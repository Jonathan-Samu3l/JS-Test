
function drawBars(canvasId, labels, series, title){
  const c = document.getElementById(canvasId);
  const ctx = c.getContext('2d');
  const ratio = window.devicePixelRatio || 1;
  const W = c.clientWidth, H = c.clientHeight;
  c.width = W*ratio; c.height = H*ratio; ctx.scale(ratio,ratio);
  ctx.fillStyle='#0b1220'; ctx.fillRect(0,0,W,H);
  const left=60, top=28, right=18, bottom=36;
  const w=W-left-right, h=H-top-bottom;
  ctx.fillStyle='#e5e7eb'; ctx.font='600 14px system-ui,-apple-system,Segoe UI,Roboto'; ctx.fillText(title,16,20);
  const max = Math.max(1, ...series);
  ctx.strokeStyle='rgba(148,163,184,.18)';
  for(let i=0;i<=4;i++){
    const y=top+h-(i/4)*h;
    ctx.beginPath(); ctx.moveTo(left,y); ctx.lineTo(left+w,y); ctx.stroke();
    ctx.fillStyle='#94a3b8'; ctx.font='11px system-ui'; ctx.textAlign='right';
    ctx.fillText('$'+(max*i/4).toFixed(0), left-8, y+3);
  }
  const step = w/labels.length, barW = step*0.65;
  for(let i=0;i<labels.length;i++){
    const x = left + i*step + (step-barW)/2;
    const bh = (series[i]/max)*h;
    const y = top + h - bh;
    const g = ctx.createLinearGradient(0,y,0,y+bh);
    g.addColorStop(0,'#60a5fa'); g.addColorStop(1,'#a78bfa');
    ctx.fillStyle=g; ctx.fillRect(x,y,barW,bh);
    ctx.fillStyle='#cbd5e1'; ctx.font='10px system-ui'; ctx.textAlign='center';
    ctx.fillText(labels[i], x+barW/2, top+h+16);
  }
}
