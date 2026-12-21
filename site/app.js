const all = q => [...document.querySelectorAll(q)];
const one = q => document.querySelector(q);
const input = one('input'), result = one('#result'), menu = one('#menu');
const pages = all('article'), links = all('#toc a');
const normalize = text => text.toLowerCase().replace(/[\s-]/g, '');
const texts = pages.map(p => normalize(p.textContent));
function filter() {
  const query = normalize(input.value);
  let count = 0;
  pages.forEach((page,i) => {
    const hit = texts[i].includes(query);
    page.hidden = links[i].hidden = !hit;
    if (hit) count++;
  });
  all('details, .chapter').forEach(group => {
    group.hidden = !group.querySelector(':scope > article:not([hidden]), :scope > a:not([hidden])');
    if(query && !group.hidden && group.tagName === 'DETAILS') group.open = true;
  });
  result.hidden = !query;
  result.querySelector('span').textContent = count ? '找到 ' + count + ' 个相关模块' : '未找到模块，请尝试芯片型号或功能名称。';
  highlight();
}
function resetSearch() {input.value=''; filter();}
function setMenu(show) {
  menu.setAttribute('aria-expanded', String(show));
  menu.textContent = show ? '收起模块目录 −' : '展开模块目录 ＋';
}
function highlight() {
  const visible = pages.filter(p => !p.hidden);
  const current = visible.filter(p => p.getBoundingClientRect().top < 143).pop() || visible[0];
  links.forEach(link => {
    const match = link.hash === '#' + current?.id;
    if(match && !link.hasAttribute('aria-current')) {
      link.setAttribute('aria-current','location');
      const box=one('aside'), r=link.getBoundingClientRect();
      if(!menu.offsetWidth && r.height && (r.bottom>box.getBoundingClientRect().bottom || r.top<box.getBoundingClientRect().top))
        box.scrollTop += r.top-box.getBoundingClientRect().top-box.clientHeight/2;
    } else if (!match) link.removeAttribute('aria-current');
  });
}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true');
links.forEach(a=>a.addEventListener('click',()=>setMenu(false)));
input.addEventListener('input',filter);
result.querySelector('button').onclick=()=>{resetSearch();input.focus();};
document.addEventListener('keydown',e=>{
  if(e.key==='/' && !e.ctrlKey && !e.metaKey && document.activeElement!==input) {
    e.preventDefault(); one('#modules').scrollIntoView(); input.focus({preventScroll:true});
  }
  if (e.key==='Escape' && document.activeElement===input) resetSearch();
});
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('hashchange',()=>{
  const target=document.getElementById(location.hash.slice(1));
  if(target?.hidden) {resetSearch(); target.scrollIntoView();}
});
highlight();
