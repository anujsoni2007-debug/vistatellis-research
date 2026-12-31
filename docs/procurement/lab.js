'use strict'
function award(q,d,a,b){
 const bids=[a,b].map(([p,f,t])=>t<=d?p*q+f:null)
 const [x,y]=bids
 return {bids,label:x===null?(y===null?'NONE':'B'):y===null?'A':x===y?'TIE':x<y?'A':'B'}
}
if(typeof module!=='undefined')module.exports=award
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id)
 const text=(node,name,value)=>{const x=document.createElement(name);x.textContent=value;node.append(x);return x}
 const names=['Unit price','Freight changes winner','Late delivery','Both arrive late','Equal delivered cost','Cheaper B arrives late','Delivery on deadline','Same price, different fees']
 const answer={NONE:'No award',TIE:'Tie',A:'Supplier A',B:'Supplier B'}
 const fields=['quantity','deadline']
 const read=id=>{
  const input=el(id),amount=Number(input.value),n=amount*(input.step==='0.01'?100:1)
  if(input.value===''||!input.validity.valid||Math.abs(n-Math.round(n))>1e-6)return NaN
  return Math.round(n)
 }
 function render(){
  const currency=examples.markets[el('market').selectedIndex][2]
  const money=n=>new Intl.NumberFormat('en',{style:'currency',currency,currencyDisplay:'code'}).format(n/100)
  const dest=el('result')
  dest.replaceChildren()
  if(fields.some(k=>!Number.isFinite(read(k)))){
   dest.textContent='Check highlighted values. Enter whole units and days, and up to two decimal places for costs.';return
  }
  const bid=s=>['unit','fee','days'].map(k=>read(k+'_'+s))
  const {label,bids}=award(read('quantity'),read('deadline'),bid('a'),bid('b'))
  text(dest,'strong',answer[label])
  const [a,b]=bids
  const cost=x=>x===null?'late':money(x)
  text(dest,'span','A · '+cost(a)+'   /   B · '+cost(b)+(a!==null&&b!==null&&a!==b?'   /   Difference '+money(Math.abs(a-b)):''))
 }
 function choose(i){
  el('scenario').selectedIndex=i
  for(const key of fields)el(key).value=examples.cases[i][key]/(el(key).step==='0.01'?100:1)
  render()
 }
 function market(){
  const [code,name,currency,topic,slug]=examples.markets[el('market').selectedIndex]
  const a=el('reading')
  a.replaceChildren()
  const l=text(a,'a',name+' · '+topic+' methodology')
  l.href='https://vistatellis.com/datasets/'+slug+'?utm_source=github&utm_medium=referral&utm_campaign=procurement_lab_'+code.toLowerCase()
  const briefs={
 "US": [
  "Which US federal contracts end in 2027?",
  "https://vistatellis.com/market-briefs/us-federal-contract-end-dates?utm_source=github&utm_medium=referral&utm_campaign=market_lab_us"
 ],
 "GB": [
  "How often did UK awards attract one bid?",
  "https://vistatellis.com/market-briefs/uk-single-bid-awards?utm_source=github&utm_medium=referral&utm_campaign=market_lab_gb"
 ],
 "AU": [
  "Where did Australian procurement dollars go?",
  "https://vistatellis.com/market-briefs/australia-goods-and-services?utm_source=github&utm_medium=referral&utm_campaign=market_lab_au"
 ],
 "CA": [
  "How did amendments change Canadian contract values?",
  "https://vistatellis.com/market-briefs/canada-procurement-amendments?utm_source=github&utm_medium=referral&utm_campaign=market_lab_ca"
 ],
 "DE": [
  "Staatsausgaben in Deutschland nach Aufgabenbereichen",
  "https://vistatellis.com/market-briefs/deutschland-staatsausgaben?utm_source=github&utm_medium=referral&utm_campaign=market_lab_de"
 ],
 "SG": [
  "How concentrated are Singapore’s merchandise imports?",
  "https://vistatellis.com/market-briefs/singapore-import-dependence?utm_source=github&utm_medium=referral&utm_campaign=market_lab_sg"
 ],
 "AE": [
  "Which partners drive the UAE goods trade balance?",
  "https://vistatellis.com/market-briefs/uae-trade-balance?utm_source=github&utm_medium=referral&utm_campaign=market_lab_ae"
 ]
}
  if(briefs[code]){
   const [title,href]=briefs[code]
   a.appendChild(document.createElement('br'))
   text(a,'a',title).href=href
  }
  el('bids').querySelectorAll('h3').forEach((x,i)=>x.textContent='Supplier '+(i?'B':'A')+' · '+currency)
  render()
 }
 for(const [code,name] of examples.markets)el('market').add(new Option(name,code))
 if(examples.markets.some(x=>x[0]===location.hash.slice(1)))el('market').value=location.hash.slice(1)
 for(const s of ['a','b']){
  const box=text(el('bids'),'div','')
  text(box,'h3','')
  for(const [key,label] of [['unit','Unit price'],['fee','Freight per order'],['days','Delivery in days']]){
   const input=text(text(box,'label',label),'input','')
   input.id=key+'_'+s;input.type='number';input.required=true;input.min='0'
   input.step=key==='days'?'1':'0.01';input.max=key==='days'?'3650':'10000000'
   fields.push(input.id)
  }
 }
 examples.cases.forEach((row,i)=>{
  el('scenario').add(new Option(names[i],row.scenario))
  const tr=el('cases').insertRow(),button=text(tr.insertCell(),'button',names[i])
  button.onclick=()=>{choose(i);el('quantity').focus()}
  tr.insertCell().textContent=answer[row.unit_only]
  tr.insertCell().textContent=answer[row.expected]
 })
 fields.forEach(k=>el(k).oninput=render)
 el('scenario').onchange=()=>choose(el('scenario').selectedIndex)
 el('market').onchange=market
 choose(1);market()
}
