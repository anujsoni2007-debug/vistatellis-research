"""Generate the VistaTellis procurement teaching cases. Python 3, no dependencies."""
import csv
import io
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent / "docs" / "procurement"
# Arithmetic is in integer minor units. Labels are policy decisions, not training predictions.
markets = [
    ("US", "United States", "USD", "Supplier selection", "supplier-quote-evaluation", 842),
    ("GB", "United Kingdom", "GBP", "Invoice reconciliation", "invoice-matching-evaluation", 826),
    ("AU", "Australia", "AUD", "Maintenance supplies", "industrial-part-pairs", 36),
    ("CA", "Canada", "CAD", "Purchase order checks", "purchase-order-lines", 124),
    ("DE", "Germany", "EUR", "Component sourcing", "industrial-part-pairs", 276),
    ("SG", "Singapore", "SGD", "Regional sourcing", "supplier-quote-evaluation", 702),
    ("AE", "United Arab Emirates", "AED", "Trade and logistics", "supplier-quote-evaluation", 784)]
# Each pair gives A and B prices, shipping fees, delivery days and an independently specified answer.
scenarios = [
    ("unit-price", 900, 0, 4, 1000, 0, 4, "A"),
    ("freight", 900, 2400, 4, 1000, 0, 4, "B"),
    ("late", 900, 0, 8, 1000, 0, 4, "B"),
    ("both-late", 900, 0, 10, 1000, 0, 9, "NONE"),
    ("equal-total", 900, 1000, 4, 1000, 0, 7, "TIE"),
    ("late-cheaper-B", 1100, 400, 6, 900, 0, 9, "A"),
    ("deadline-inclusive", 1100, 0, 7, 900, 0, 7, "B"),
    ("same-price", 1000, 0, 5, 1000, 200, 4, "A")]
def decide(qty, deadline, a, b):
    if any(type(v) is not int or v < 0 for v in (qty,deadline,*a,*b)) or not qty:
        raise ValueError("Use integer inputs and positive quantity")
    bids = [(price*qty+fee,name) for (price,fee,days),name in ((a,"A"),(b,"B")) if days<=deadline]
    if not bids:
        return "NONE"
    if len(bids)==2 and bids[0][0]==bids[1][0]:
        return "TIE"
    return min(bids)[1]

def cases():
    for name,pa,fa,da,pb,fb,db,label in scenarios:
        answer=decide(10,7,(pa,fa,da),(pb,fb,db))
        if answer!=label:
            raise AssertionError(name)
        naive="TIE" if pa==pb else "A" if pa<pb else "B"
        yield dict(scenario=name,quantity=10,deadline=7,unit_a=pa,fee_a=fa,days_a=da,
                   unit_b=pb,fee_b=fb,days_b=db,unit_only=naive,expected=label)

def main():
    rows=list(cases())
    buf=io.StringIO()
    writer=csv.DictWriter(buf,fieldnames=list(rows[0]),lineterminator="\n")
    writer.writeheader()
    writer.writerows(rows)
    payload={"cases":rows,"markets":markets}
    outputs={"cases.csv":buf.getvalue(),"examples.js":"const examples = "+json.dumps(payload,indent=2)+";\n"}
    for path,content in outputs.items():
        if sys.argv[1:]==["--write"]:
            (ROOT/path).write_text(content,encoding="utf-8")
        elif (ROOT/path).read_text(encoding="utf-8")!=content:
            raise ValueError("Stale example file "+path)
    print("Unit-price disagreements:",sum(r["unit_only"]!=r["expected"] for r in rows),"of",len(rows))
    print("Delivered cost with deadline check: all labels matched")

if __name__=="__main__":
    main()
