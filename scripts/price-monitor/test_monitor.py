import sys
import unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from monitor import extract, price_values

class PriceParserTests(unittest.TestCase):
    def test_wan_price(self):
        self.assertEqual(price_values("厂商指导价 28.98万元"), [289800])
    def test_embedded_config(self):
        html = """<script>var config = {"result":{"paramtypeitems":[{"name":"基本参数","paramitems":[{"name":"厂商指导价","valueitems":[{"specid":"12345","value":"28.98万"},{"specid":"12346","value":"31.98万"}]}]}]}};</script>"""
        self.assertEqual(extract(html), [
            {"spec_id":"12345","price_cny":289800},
            {"spec_id":"12346","price_cny":319800}
        ])
    def test_table_fallback(self):
        html = "<table><tr><th>厂商指导价</th><td>25.88万元</td><td>27.88万元</td></tr></table>"
        self.assertEqual(extract(html), [
            {"spec_id":None,"price_cny":258800},
            {"spec_id":None,"price_cny":278800}
        ])
    def test_unlabelled_values_rejected(self):
        with self.assertRaises(Exception):
            extract("<p>续航600km，电机200kW</p>")

if __name__ == "__main__":
    unittest.main()
