import assert from "node:assert/strict";
import test from "node:test";
import { extractDromPhoto, parseDromModifications } from "../src/lib/import-calculator/dromCatalog.ts";

test("Drom generation parser extracts engine-modification links and production periods", () => {
  const html = `
    <table>
      <tr><td>1.5 л, 181 л.с., Бензин, Робот, Передний (FF)</td></tr>
      <tr><td><a href="/catalog/lynk_and_co/03/452198/">1.5 AMT Plus</a></td><td>10.2022 - н.в.</td><td>BHE15-EFZ</td></tr>
      <tr><td><a href="/catalog/lynk_and_co/03/452199/">1.5 AMT Pro</a></td><td>10.2022 - н.в.</td><td>BHE15-EFZ</td></tr>
    </table>`;
  const modifications = parseDromModifications(html);
  assert.equal(modifications.length, 1);
  assert.equal(modifications[0].name, "1.5 AMT");
  assert.equal(modifications[0].period, "10.2022 - н.в.");
  assert.equal(modifications[0].url, "https://www.drom.ru/catalog/lynk_and_co/03/452198/");
  assert.match(modifications[0].engine ?? "", /1\.5 л, 181 л\.с\./);
});

test("Drom parser ignores links outside the catalog and duplicate modification URLs", () => {
  const html = `
    <a href="https://example.com/catalog/car/1/">Wrong host</a>
    <a href="/catalog/lynk_and_co/03/452198/">1.5 AMT Plus</a>
    <a href="/catalog/lynk_and_co/03/452198/">1.5 AMT Plus duplicate</a>
    <a href="/catalog/lynk_and_co/03/g_2022_17088/">Generation</a>`;
  const modifications = parseDromModifications(html);
  assert.equal(modifications.length, 1);
});

test("Drom photo extraction accepts HTTPS Drom-hosted images only", () => {
  assert.equal(
    extractDromPhoto('<meta property="og:image" content="https://s.auto.drom.ru/photo/vehicle.jpg">'),
    "https://s.auto.drom.ru/photo/vehicle.jpg",
  );
  assert.equal(
    extractDromPhoto('<meta property="og:image" content="https://example.com/car.jpg">'),
    null,
  );
});

test("Drom normalization keeps ambiguous short labels such as Pro", () => {
  const parsed = parseDromModifications(`
    <a href="/catalog/lynk_and_co/03/452198/">1.5 AMT Pro</a>
    <a href="/catalog/lynk_and_co/03/452199/">Pro</a>`);
  assert.deepEqual(parsed.map((x) => x.name), ["1.5 AMT", "Pro"]);
});

test("Drom F49 China catalog table groups Fashion and Exclusive under one engine modification", () => {
  const html = `
    <table>
      <tr><td>1.5 л, 140 л.с., бензин, робот, передний привод</td></tr>
      <tr><td><a href="/catalog/bmw/x1/41001/">sDrive 20Li SAT Fashion</a></td><td>08.2019 - 03.2023</td><td>B38A15M0</td></tr>
      <tr><td><a href="/catalog/bmw/x1/41002/">sDrive 20Li SAT Exclusive</a></td><td>08.2019 - 03.2023</td><td>B38A15M0</td></tr>
    </table>`;
  const parsed = parseDromModifications(html);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].name, "sDrive 20Li SAT");
  assert.equal(parsed[0].period, "08.2019 - 03.2023");
  assert.match(parsed[0].engine ?? "", /1\.5 л, 140 л\.с/);
});
