#!/usr/bin/env python3
"""Fetch the latest published daily rates from the official Bank of Russia XML feed."""

from datetime import datetime, timezone
from decimal import Decimal, InvalidOperation
from pathlib import Path
from urllib.request import Request, urlopen
import json
import xml.etree.ElementTree as ET

SOURCE_URL = "https://www.cbr.ru/scripts/XML_daily.asp"
CODES = ("USD", "EUR", "CNY", "JPY", "KRW")
OUTPUT = Path("frontend/public/data/exchange-rates.json")


def main() -> None:
    request = Request(
        SOURCE_URL,
        headers={"User-Agent": "TKS-CurrencyUpdater/1.0", "Accept": "application/xml,text/xml"},
    )
    with urlopen(request, timeout=30) as response:
        if response.status != 200:
            raise RuntimeError(f"CBR returned HTTP {response.status}")
        xml_data = response.read()

    root = ET.fromstring(xml_data)
    rate_date = root.attrib.get("Date")
    if not rate_date:
        raise RuntimeError("CBR XML does not contain the official rate date")

    rates = {}
    for item in root.findall("Valute"):
        code = item.findtext("CharCode")
        if code not in CODES:
            continue
        nominal_text = item.findtext("Nominal")
        value_text = item.findtext("Value")
        if not nominal_text or not value_text:
            raise RuntimeError(f"Missing nominal/value for {code}")
        try:
            nominal = Decimal(nominal_text.replace(",", "."))
            value = Decimal(value_text.replace(",", "."))
        except InvalidOperation as exc:
            raise RuntimeError(f"Invalid numeric rate for {code}") from exc
        if nominal <= 0 or value <= 0:
            raise RuntimeError(f"Non-positive rate for {code}")
        rates[code] = format(value / nominal, "f")

    missing = sorted(set(CODES) - set(rates))
    if missing:
        raise RuntimeError("CBR feed is missing required currencies: " + ", ".join(missing))

    payload = {
        "source": SOURCE_URL,
        "rateDate": rate_date,
        "fetchedAt": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
        "rates": rates,
    }
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(payload, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
