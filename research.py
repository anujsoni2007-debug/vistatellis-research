"""Generate an import concentration brief from public VistaTellis aggregates."""
import json, sys
from urllib.request import urlopen
from urllib.parse import urlencode

def read(**params):
    with urlopen('https://vistatellis.com/api/v1/research?' + urlencode(params),timeout=30) as r:
        return json.load(r)

def brief(code):
    if not code.isdigit() or len(code)!=6:
        raise ValueError('Expected six-digit HS product')
    markets=[]
    for info in read(q=code)['reports']:
        data=read(id=info['id'])
        if data['kind']=='risk' and data['id'].endswith('-'+code):
            markets.append(data)
    if not markets:
        raise ValueError('No published markets for this code')
    print('# Import concentration for HS '+code+'\n')
    print('Market report | Year | Imports USD | Largest origin | Share | HHI')
    print('---|---:|---:|---|---:|---:')
    for r in sorted(markets,key=lambda x:-x['rows'][-1][1]):
        year,usd,count,leader,share,hhi=r['rows'][-1]
        print(f"[{r['name']}]({r['url']}) | {year} | {usd:,.0f} | {leader} | {share}% | {hhi}")
    print(f"\nSource: [CEPII BACI]({r['source']}) · [Open Licence]({r['license']}). Aggregated by VistaTellis. Selected markets only.")

if __name__=='__main__':
    brief(sys.argv[1] if len(sys.argv)>1 else '851713')
