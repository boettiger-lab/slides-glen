// Draws arrows into <span class="arr" data-dir="right|both|up|down" data-len="N">
document.querySelectorAll('.arr').forEach(el => {
  const d = el.dataset.dir || 'right', L = +(el.dataset.len || 100), v = d === 'up' || d === 'down';
  const w = v ? 16 : L, h = v ? L : 16, s = 'stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  let p = '';
  if (!v) { p = `<line x1="3" y1="8" x2="${L-3}" y2="8" ${s}/>`;
    p += `<path d="M${L-11} 2 L${L-3} 8 L${L-11} 14" ${s}/>`;
    if (d === 'both') p += `<path d="M11 2 L3 8 L11 14" ${s}/>`; }
  else { p = `<line x1="8" y1="3" x2="8" y2="${L-3}" ${s}/>`;
    p += d === 'up' ? `<path d="M2 11 L8 3 L14 11" ${s}/>` : `<path d="M2 ${L-11} L8 ${L-3} L14 ${L-11}" ${s}/>`; }
  el.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${p}</svg>`;
});
