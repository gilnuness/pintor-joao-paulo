// Menu mobile
const menu = document.getElementById('menu');
document.querySelectorAll('[data-menu-open]').forEach(b => b.addEventListener('click', () => { menu.classList.add('open'); b.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; }));
document.querySelectorAll('[data-menu-close]').forEach(b => b.addEventListener('click', () => { menu.classList.remove('open'); document.body.style.overflow = ''; }));
menu && menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); document.body.style.overflow = ''; }));

// Décadas (home)
document.querySelectorAll('[data-tab]').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === t));
  document.querySelectorAll('[data-panel]').forEach(p => p.hidden = p.dataset.panel !== t.dataset.tab);
}));

// Exposições (mobile)
document.querySelectorAll('[data-exp-tab]').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('[data-exp-tab]').forEach(x => x.classList.toggle('on', x === t));
  document.querySelectorAll('[data-exp]').forEach(c => c.classList.toggle('on', c.dataset.exp === t.dataset.expTab));
}));

// Filtros das páginas de obra
const filters = document.querySelector('[data-filters]');
if (filters) {
  const apply = v => {
    filters.querySelectorAll('[data-filter]').forEach(c => c.classList.toggle('on', c.dataset.filter === v));
    document.querySelectorAll('[data-f]').forEach(el => el.classList.toggle('is-hidden', v !== 'all' && el.dataset.f !== v));
    document.querySelectorAll('[data-group]').forEach(g => g.classList.toggle('is-hidden', v !== 'all' && g.dataset.group !== v));
  };
  filters.querySelectorAll('[data-filter]').forEach(c => c.addEventListener('click', () => apply(c.dataset.filter)));
  const d = new URLSearchParams(location.search).get('d');
  if (d && filters.querySelector(`[data-filter="${d}"]`)) apply(d);
}
