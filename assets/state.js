
// ===== Shared State =====
const DEFAULT_STATE = {
  fx: 1.375, // CAD per 1 USD
  us_withholding: 0.15,
  targets: { QDTE: 45, XDTE: 35, YMAX: 20 },
  holdings: [
    // Weekly (USD)
    {ticker:'QDTE', shares:685, price:35.52, currency:'USD', yieldPct:39.7, freq:'weekly', domicile:'US'},
    {ticker:'XDTE', shares:430, price:44.00, currency:'USD', yieldPct:30.9, freq:'weekly', domicile:'US'},
    {ticker:'YMAX', shares:823, price:13.14, currency:'USD', yieldPct:66.5, freq:'weekly', domicile:'US'},
    // Monthly (USD)
    {ticker:'QQQY', shares:318, price:26.10, currency:'USD', yieldPct:14.92, freq:'monthly', domicile:'US'},
    {ticker:'USCL', shares:328, price:22.40, currency:'USD', yieldPct:12.98, freq:'monthly', domicile:'US'},
    // Monthly (CAD)
    {ticker:'QQCL', shares:252, price:24.00, currency:'CAD', yieldPct:14.74, freq:'monthly', domicile:'CA'},
    {ticker:'HTAE', shares:310, price:16.66, currency:'CAD', yieldPct:11.53, freq:'monthly', domicile:'CA'},
    {ticker:'HYLD', shares:377, price:13.70, currency:'CAD', yieldPct:12.90, freq:'monthly', domicile:'CA'},
    // Cash ETF (CAD)
    {ticker:'CASH', shares:78, price:50.03, currency:'CAD', yieldPct:2.55, freq:'monthly', domicile:'CA'},
  ]
};

function loadState(){
  try{
    const raw = localStorage.getItem('js_pro_site_state');
    if(!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    const st = JSON.parse(raw);
    if(!st.holdings || !Array.isArray(st.holdings)) st.holdings = DEFAULT_STATE.holdings;
    if(typeof st.fx !== 'number') st.fx = DEFAULT_STATE.fx;
    if(typeof st.us_withholding !== 'number') st.us_withholding = DEFAULT_STATE.us_withholding;
    if(!st.targets) st.targets = DEFAULT_STATE.targets;
    return st;
  }catch(e){ return JSON.parse(JSON.stringify(DEFAULT_STATE)); }
}
function saveState(st){ localStorage.setItem('js_pro_site_state', JSON.stringify(st)); }

function cadValue(h, fx){ const px = h.price * (h.currency==='USD'? fx:1); return px * h.shares; }
function annualIncomeGross(h, fx){ const v = cadValue(h, fx); const y = (h.yieldPct||0)/100; return v*y; }
function annualIncomeNet(h, fx, wh){
  const gross = annualIncomeGross(h, fx);
  const hit = (h.domicile==='US') ? gross * wh : 0;
  return gross - hit;
}
function monthlyIncomeNet(h, fx, wh){ return annualIncomeNet(h, fx, wh)/12; }
function weeklyIncomeNet(h, fx, wh){ return annualIncomeNet(h, fx, wh)/52; }

function totals(st){
  const fx = st.fx, wh = st.us_withholding;
  let value=0, annG=0, annN=0, monN=0, wkN=0;
  st.holdings.forEach(h=>{
    const v=cadValue(h,fx); value+=v;
    const g=annualIncomeGross(h,fx); annG+=g;
    const n=annualIncomeNet(h,fx,wh); annN+=n; monN+=n/12; wkN+=n/52;
  });
  return {value, annG, annN, monN, wkN};
}
function weights(st){
  const fx=st.fx; const tot = st.holdings.reduce((s,h)=>s+cadValue(h,fx),0);
  const map={}; st.holdings.forEach(h=> map[h.ticker]=(cadValue(h,fx)/tot)*100 );
  return {tot, map};
}
