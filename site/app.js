const find = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const input = find('input');
const result = find('#result');
const menu = find('#menu');
const pages = all('article');
const links = all('#toc a');
const normalize = text => text.toLowerCase().replace(/[\s-]/g, '');
const texts = pages.map((p,i) => normalize(p.textContent + links[i].textContent));

function setMenu(show) {
  menu.setAttribute('aria-expanded', String(show));
  menu.textContent = show ? '收起目录' : '展开目录';
}

function highlight() {
  const current = pages.filter(p => !p.hidden && p.getBoundingClientRect().top < 130).pop();
  const after = find('#switches').getBoundingClientRect().top < 130;
  links.forEach(link => {
    const active = !after && link.hash === '#' + current?.id;
    if (!active) link.removeAttribute('aria-current');
    else if (!link.hasAttribute('aria-current')) {
      link.setAttribute('aria-current','location');
      const toc = find('#toc'), pos = link.getBoundingClientRect();
      if (!menu.offsetWidth && pos.height && (pos.bottom > toc.getBoundingClientRect().bottom || pos.top < toc.getBoundingClientRect().top)) {
        toc.scrollTop += pos.top - toc.getBoundingClientRect().top - toc.clientHeight/2;
      }
    }
  });
}

function filter() {
  const query = normalize(input.value);
  let count = 0;
  pages.forEach((page,i) => {
    const hit = texts[i].includes(query);
    page.hidden = links[i].hidden = !hit;
    if (hit) count++;
  });
  all('details,.chapter').forEach(group => {
    group.hidden = !group.querySelector(':scope > article:not([hidden]),:scope > a:not([hidden])');
    if (query && !group.hidden && group.tagName === 'DETAILS') group.open = true;
  });
  find('.intro').hidden = Boolean(query);
  result.hidden = !query;
  result.querySelector('span').textContent = count ? '找到 ' + count + ' 个相关模块' : '没有找到，试试器件型号或功能名。';
  setMenu(false);
  window.scrollTo(0,0);
  highlight();
}

function resetSearch() { input.value=''; filter(); }
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
links.forEach(a => a.addEventListener('click', () => setMenu(false)));
input.addEventListener('input',filter);
result.querySelector('button').onclick = () => { resetSearch(); input.focus({preventScroll:true}); };
document.addEventListener('keydown',event => {
  if(event.key==='/' && !event.ctrlKey && !event.metaKey && document.activeElement!==input) {
    event.preventDefault();
    input.focus();
  }
  if(event.key==='Escape' && document.activeElement===input) resetSearch();
});
find('nav a').addEventListener('click', resetSearch);
find('footer a').addEventListener('click', resetSearch);
window.addEventListener('hashchange', () => {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.hidden) {resetSearch(); target.scrollIntoView();}
});
window.addEventListener('scroll',highlight,{passive:true});
highlight();
