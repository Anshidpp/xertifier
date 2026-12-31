const $ = s => document.querySelector(s); document.documentElement.classList.add('js');
const nav = $('#nav'), menu = $('.menu'), drop = $('.drop'), dbtn = drop.querySelector('button'), top_ = $('.top');
function set(el, btn, on) { el.classList.toggle('open', on); btn.setAttribute('aria-expanded', on) }
menu.onclick = () => set(nav, menu, !nav.classList.contains('open'));
dbtn.onclick = () => set(drop, dbtn, !drop.classList.contains('open'));
document.addEventListener('click', e => { if (!drop.contains(e.target)) set(drop, dbtn, false) });
drop.addEventListener('focusout', e => { if (e.relatedTarget && !drop.contains(e.relatedTarget)) set(drop, dbtn, false) });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { set(drop, dbtn, false); set(nav, menu, false) } });
addEventListener('scroll', () => top_.hidden = scrollY < 600, { passive: true }); top_.onclick = () => scrollTo({ top: 0 });
$('#yr').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('rv'); io.unobserve(e.target) } }));
    document.querySelectorAll('.cards,.steps,.values p').forEach(el => { el.classList.add('rv'); io.observe(el) })
}
