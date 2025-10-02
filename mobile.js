// 100vh fix for mobile browsers and notch-safe spacing
function setVh(){
  document.documentElement.style.setProperty('--vh', (window.innerHeight * 0.01) + 'px');
}
setVh(); window.addEventListener('resize', setVh);

// Make wide Tailwind grids more phone-friendly (non-destructive)
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.grid').forEach(g=>{
    const cls = g.className || '';
    if (/(^|\s)grid-cols-(4|5|6|7|8|9|10)(\s|$)/.test(cls)) {
      g.classList.add('grid-tight');
    }
  });
  // Tone down giant hero headings
  document.querySelectorAll('h1').forEach(h=>h.classList.add('h-hero'));
  document.querySelectorAll('h2,p.lead').forEach(h=>h.classList.add('h-sub'));
});