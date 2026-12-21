const find = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const input = find('input');
const result = find('#result');
const menu = find('#menu');
const pages = all('article');
const links = all('#toc details:not(.intro-links) a');
const introLinks = all('.intro-links a');
const topics = all('#architecture h3');
const normalize = text => text.toLowerCase().replace(/[\s-]/g, '');
const texts = pages.map((p,i) => normalize(p.textContent + links[i].textContent));

function setMenu(show) {
  menu.setAttribute('aria-expanded', String(show));
  menu.textContent = show ? '收起目录' : '展开目录';
}

function highlight() {
  const current = [...topics, ...pages].filter(p => !p.closest('[hidden]') && p.getBoundingClientRect().top < 130).pop();
  const after = find('#study').getBoundingClientRect().top < 130;
  [...introLinks, ...links].forEach(link => {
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
  all('details:not(.intro-links),.chapter').forEach(group => {
    group.hidden = !group.querySelector(':scope > article:not([hidden]),:scope > a:not([hidden])');
    if (query && !group.hidden && group.tagName === 'DETAILS') group.open = true;
  });
  all('.intro,.intro-links,#study,#sources').forEach(el => el.hidden = Boolean(query));
  result.hidden = !query;
  result.querySelector('span').textContent = count ? '找到 ' + count + ' 个相关模块' : '没有找到，试试器件型号或功能名。';
  setMenu(false);
  window.scrollTo(0,0);
  highlight();
}

function resetSearch() { input.value=''; filter(); find('#toc').scrollTop = 0; }
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
all('a[href^="#"]').forEach(a => a.addEventListener('click', () => {
  const target = document.getElementById(a.hash.slice(1));
  if (target?.closest('[hidden]')) resetSearch();
  setMenu(false);
}));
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
  if (target?.closest('[hidden]')) {resetSearch(); target.scrollIntoView();}
});
window.addEventListener('scroll',highlight,{passive:true});
highlight();
