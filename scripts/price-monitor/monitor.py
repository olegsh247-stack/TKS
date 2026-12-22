#!/usr/bin/env python3
"""Autohome price monitor. It never edits the vehicle catalog."""
import argparse, csv, hashlib, json, re, sys, time
import urllib.error, urllib.parse, urllib.request, urllib.robotparser
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
UA = "TKS-Price-Monitor/1.0 (+https://github.com/olegsh247-stack/TKS)"
LABEL = re.compile(r"(厂商指导价|官方指导价|指导价格|建议零售价)")
ASSIGN = re.compile(r"(?:var|let|const)\s+config\s*=\s*", re.I)
PATTERNS = [re.compile(r"(?<!\d)(\d{1,3}(?:,\d{3})*(?:\.\d+)?)\s*万元?"),
            re.compile(r"[¥￥]\s*(\d{1,3}(?:,\d{3})*(?:\.\d+)?)")]

class MonitorError(Exception): pass
class Blocked(MonitorError): pass

class TableRows(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.active=False; self.buf=[]; self.rows=[]
    def handle_starttag(self, tag, attrs):
        if tag == "tr" and not self.active: self.active=True; self.buf=[]
    def handle_endtag(self, tag):
        if tag == "tr" and self.active:
            self.rows.append(" ".join("".join(self.buf).split())); self.active=False; self.buf=[]
    def handle_data(self, data):
        if self.active: self.buf.append(data)

def price_values(text):
    result=[]
    for pattern in PATTERNS:
        for match in pattern.finditer(text.replace("，", ",")):
            value=float(match.group(1).replace(",", ""))
            if "万" in match.group(0): value*=10000
            if 10000 <= value <= 10000000: result.append(int(round(value)))
    return result

def walk(node, spec_id=None):
    out=[]
    if isinstance(node, dict):
        sid=spec_id
        for key in ("specid","specId","SpecId","id"):
            value=node.get(key)
            if isinstance(value,(str,int)) and str(value).isdigit(): sid=str(value); break
        label=" ".join(str(node.get(k,"")) for k in ("name","title","itemname","paramname"))
        if LABEL.search(label):
            keys=("valueitems","values","value","val","price","content","paramitems")
            children=[node[k] for k in keys if k in node]
            if not children: children=[{k:v for k,v in node.items() if k not in ("name","title","itemname","paramname")}]
            for child in children: out.extend(walk(child,sid))
            return out
        for child in node.values(): out.extend(walk(child,sid))
    elif isinstance(node,list):
        for child in node: out.extend(walk(child,spec_id))
    elif isinstance(node,(str,int,float)):
        for value in price_values(str(node)): out.append({"spec_id":spec_id,"price_cny":value})
    return out

def extract(html):
    match=ASSIGN.search(html); found=[]
    if match:
        try: config=json.JSONDecoder().raw_decode(html[match.end():].lstrip())[0]
        except json.JSONDecodeError: config=None
        if config is not None: found=walk(config)
    if not found:
        parser=TableRows(); parser.feed(html)
        for row in parser.rows:
            if LABEL.search(row):
                for value in price_values(row): found.append({"spec_id":None,"price_cny":value})
    unique={(x.get("spec_id"),x["price_cny"]) for x in found}
    result=[{"spec_id":sid,"price_cny":price} for sid,price in sorted(unique,key=lambda x:(x[0] or "",x[1]))]
    if not result: raise MonitorError("No labelled Autohome price row parsed")
    return result

def fetch(url):
    last=None
    for attempt in range(3):
        req=urllib.request.Request(url,headers={"User-Agent":UA,"Accept":"text/html,application/xhtml+xml","Accept-Language":"zh-CN,zh;q=0.9","Referer":"https://www.autohome.com.cn/"})
        try:
            with urllib.request.urlopen(req,timeout=25) as response:
                if response.status != 200: raise MonitorError("HTTP " + str(response.status))
                return response.read().decode(response.headers.get_content_charset() or "utf-8","replace")
        except urllib.error.HTTPError as exc:
            if exc.code in (403,429): raise Blocked("Autohome blocked request: HTTP " + str(exc.code))
            last=exc
            if exc.code < 500: break
        except Exception as exc: last=exc
        if attempt < 2: time.sleep(2**attempt)
    raise MonitorError("Page request failed: " + str(last))

def robots():
    url="https://car.autohome.com.cn/robots.txt"; rp=urllib.robotparser.RobotFileParser(); rp.set_url(url)
    req=urllib.request.Request(url,headers={"User-Agent":UA})
    try:
        with urllib.request.urlopen(req,timeout=20) as response: rp.parse(response.read().decode("utf-8","replace").splitlines())
    except urllib.error.HTTPError as exc:
        if exc.code != 404: raise Blocked("robots.txt HTTP " + str(exc.code))
        rp.parse([])
    except Exception as exc: raise Blocked("Could not verify robots.txt: " + str(exc))
    return rp

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--csv",type=Path,default=ROOT/"frontend/public/catalog/vehicles.csv")
    p.add_argument("--state",type=Path,default=ROOT/"data/price-monitor/state.json")
    p.add_argument("--events",type=Path,default=ROOT/"data/price-monitor/changes.jsonl")
    p.add_argument("--summary",type=Path,default=Path("price-monitor-summary.md"))
    p.add_argument("--max-urls",type=int,default=0); p.add_argument("--delay",type=float,default=1.2)
    a=p.parse_args()
    with a.csv.open("r",encoding="utf-8-sig",newline="") as f:
        reader=csv.DictReader(f); rows=list(reader)
        required={"brand","model","modification","price_raw","source_url"}
        if not reader.fieldnames or not required.issubset(reader.fieldnames): raise MonitorError("Invalid catalog header")
        width=len(reader.fieldnames)
        if any(None in row or len(row)!=width or any(value is None for value in row.values()) for row in rows):
            raise MonitorError("Catalog contains a row with inconsistent CSV width")
    groups={}
    for row in rows:
        url=row["source_url"].strip(); parsed=urllib.parse.urlparse(url)
        if parsed.scheme!="https" or not parsed.hostname or not parsed.hostname.endswith("autohome.com.cn"): raise MonitorError("Unsupported source URL: "+url)
        url=urllib.parse.urlunparse((parsed.scheme,parsed.netloc,parsed.path,"",parsed.query,""))
        groups.setdefault(url,[]).append({k:row[k] for k in ("brand","model","modification","price_raw")})
    urls=sorted(groups)
    if a.max_urls>0: urls=urls[:a.max_urls]
    state=json.loads(a.state.read_text(encoding="utf-8")) if a.state.exists() else {"schema_version":1,"sources":{}}
    if state.get("schema_version")!=1 or not isinstance(state.get("sources"),dict): raise MonitorError("Invalid state.json")
    old=state["sources"]; updated=dict(old); events=[]; errors=[]; checked=baseline=changed=0
    stamp=datetime.now(timezone.utc).replace(microsecond=0).isoformat(); rp=robots(); blocked=False
    for i,url in enumerate(urls):
        if not rp.can_fetch(UA,url):
            error="Disallowed by robots.txt"
            record=dict(old.get(url,{})); record.update({"status":"error","last_checked":stamp,"last_error":error,"catalog_rows":groups[url]})
            updated[url]=record; errors.append((url,error)); continue
        try:
            html=fetch(url); prices=sorted(extract(html),key=lambda x:(x.get("spec_id") or "",x["price_cny"]))
            previous=old.get(url,{}); old_prices=previous.get("prices")
            if old_prices is None: baseline+=1
            elif old_prices!=prices:
                changed+=1; events.append({"event_type":"price_snapshot_changed","detected_at":stamp,"source_url":url,"previous_prices":old_prices,"current_prices":prices,"catalog_rows":groups[url],"note":"Page-level signal; exact trim mapping requires manual review."})
            updated[url]={"status":"ok","last_checked":stamp,"last_success":stamp,"prices":prices,"catalog_rows":groups[url],"page_sha256":hashlib.sha256(html.encode()).hexdigest()}
            checked+=1
        except Blocked as exc:
            record=dict(old.get(url,{})); record.update({"status":"error","last_checked":stamp,"last_error":str(exc),"catalog_rows":groups[url]})
            updated[url]=record; errors.append((url,str(exc))); blocked=True; break
        except Exception as exc:
            record=dict(old.get(url,{})); record.update({"status":"error","last_checked":stamp,"last_error":str(exc),"catalog_rows":groups[url]}); updated[url]=record
            errors.append((url,str(exc)))
        if i<len(urls)-1: time.sleep(a.delay)
    if blocked:
        for url in urls[i+1:]:
            error="Skipped after access block; no further requests sent."
            record=dict(old.get(url,{})); record.update({"status":"error","last_checked":stamp,"last_error":error,"catalog_rows":groups[url]})
            updated[url]=record; errors.append((url,error))
    state.update({"last_run":stamp,"sources":updated}); a.state.parent.mkdir(parents=True,exist_ok=True)
    a.state.write_text(json.dumps(state,ensure_ascii=False,indent=2,sort_keys=True)+"\n",encoding="utf-8")
    if events:
        a.events.parent.mkdir(parents=True,exist_ok=True)
        with a.events.open("a",encoding="utf-8") as f:
            for event in events: f.write(json.dumps(event,ensure_ascii=False,sort_keys=True)+"\n")
    report=["# TKS Price Monitor","", "- Run: "+stamp,"- Unique pages: "+str(len(urls)),"- Parsed: "+str(checked),"- Baselines: "+str(baseline),"- Changed pages: "+str(changed),"- Errors/skipped: "+str(len(errors)),""]
    if events:
        report+=["## Changes requiring review",""]
        for event in events: report+=["- "+event["source_url"],"  - Previous: "+str(event["previous_prices"]),"  - Current: "+str(event["current_prices"])]
    elif checked: report+=["No page-level price changes detected."]
    if errors: report+=["","## Errors",""]+["- "+url+" — "+error for url,error in errors[:100]]
    report+=["","> Never updates vehicles.csv. Confirm exact trim mapping before any catalog price edit.",""]
    a.summary.parent.mkdir(parents=True,exist_ok=True); a.summary.write_text("\n".join(report),encoding="utf-8"); print("\n".join(report))
    return 0 if checked else 1

if __name__=="__main__":
    try: raise SystemExit(main())
    except Exception as exc:
        print("FATAL: "+str(exc),file=sys.stderr); raise SystemExit(2)
