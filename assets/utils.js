
function fmt0(n){ return n.toLocaleString(undefined,{maximumFractionDigits:0}); }
function fmt2(n){ return n.toLocaleString(undefined,{maximumFractionDigits:2}); }
function navbar(activeId){
  return `
  <header class="nav">
    <div class="wrap top">
      <div class="brand">Weekly Income Portfolio</div>
      <nav class="menu">
        <a id="nav_home" href="index.html">Overview</a>
        <a id="nav_port" href="portfolio.html">Portfolio</a>
        <a id="nav_income" href="income.html">Income</a>
        <a id="nav_risk" href="risk.html">Risk</a>
        <a id="nav_cal" href="calendar.html">Calendar</a>
        <a id="nav_trades" href="trades.html">Trade Builder</a>
        <a id="nav_set" href="settings.html">Settings</a>
      </nav>
    </div>
  </header>`;
}
function setActive(id){ document.querySelectorAll('nav .menu a').forEach(a=>a.classList.remove('active')); const el=document.getElementById(id); if(el) el.classList.add('active'); }
function toast(msg){
  let t = document.getElementById('toast'); if(!t){ t=document.createElement('div'); t.id='toast'; t.className='toast'; document.body.appendChild(t); }
  t.textContent=msg; t.style.display='block'; setTimeout(()=>t.style.display='none', 2400);
}
