'use strict';

const papers = [
  { id: 'P-013', name: '雾白书纸', use: 'print', gsm: 100, pack: 100, price: 46, stock: true, color: '#f5f2e8', note: '平滑无涂布，适合轻墨量的书刊内页。' },
  { id: 'P-026', name: '茶米道林', use: 'print', gsm: 80, pack: 100, price: 32, stock: true, color: '#ecdfbf', note: '略带暖黄，适合长篇阅读和笔记本内页。' },
  { id: 'P-041', name: '薄荷再生', use: 'print', gsm: 120, pack: 100, price: 55, stock: false, color: '#c1d4bc', note: '可见细小杂纤维，建议先做小幅打样。' },
  { id: 'P-053', name: '浅砾灰', use: 'print', gsm: 110, pack: 100, price: 39, stock: true, color: '#d6d7d3', note: '细面灰底，适合单色图版和刊物插页。' },
  { id: 'C-017', name: '暮蓝棉卡', use: 'card', gsm: 300, pack: 25, price: 68, stock: false, color: '#465b6d', note: '长棉纤维，适合烫银和压凹，普通彩印偏暗。' },
  { id: 'C-031', name: '木棉红', use: 'card', gsm: 260, pack: 25, price: 52, stock: true, color: '#c56c51', note: '双面通染，裁边同色，推荐名片和贺卡。' },
  { id: 'C-042', name: '象牙细纹', use: 'card', gsm: 350, pack: 25, price: 79, stock: true, color: '#efead4', note: '正面细纹、背面平滑，适合凸版请柬。' },
  { id: 'W-002', name: '原色牛皮', use: 'wrap', gsm: 120, pack: 50, price: 35, stock: true, color: '#bc925f', note: '韧性好，适合书封和小物包装。' },
  { id: 'W-006', name: '湖青包纸', use: 'wrap', gsm: 90, pack: 50, price: 40, stock: false, color: '#6b9d94', note: '单面压光，折叠后有柔和光泽。' },
  { id: 'W-011', name: '杏仁薄页', use: 'wrap', gsm: 45, pack: 50, price: 23, stock: true, color: '#ecc9a3', note: '半透明，适合礼盒内衬与隔页。' }
];
const uses = { all: '全部用途', print: '书刊印刷', card: '卡片请柬', wrap: '包装衬纸' };
const sorts = { default: '店内推荐', 'price-asc': '包价从低到高', 'price-desc': '包价从高到低' };
const storageKey = 'songyu.paper.samples.v1';
const main = document.querySelector('#main');
const count = document.querySelector('#count');
const listLink = document.querySelector('#listLink');
const sampleLink = document.querySelector('#sampleLink');
const byId = id => papers.find(paper => paper.id === id);

function loadSamples() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(ids) ? [...new Set(ids.filter(byId))] : [];
  } catch {
    return [];
  }
}
let samples = loadSamples();

function currentView() {
  const [path, query] = location.hash.slice(1).split('?');
  const params = new URLSearchParams(query);
  const use = params.get('use');
  const sort = params.get('sort');
  return {
    path: path || 'papers',
    use: Object.keys(uses).includes(use) ? use : 'all',
    stock: params.get('stock') === '1',
    sort: Object.keys(sorts).includes(sort) ? sort : 'default',
    fromSamples: params.get('from') === 'samples'
  };
}

function url(path, filter, fromSamples = false) {
  const params = new URLSearchParams();
  if (filter.use !== 'all') params.set('use', filter.use);
  if (filter.stock) params.set('stock', '1');
  if (filter.sort !== 'default') params.set('sort', filter.sort);
  if (fromSamples) params.set('from', 'samples');
  return '#' + path + (params.toString() ? '?' + params.toString() : '');
}

function options(values, current) {
  return Object.entries(values).map(([key, label]) =>
    `<option value="${key}" ${key === current ? 'selected' : ''}>${label}</option>`
  ).join('');
}

function sampleButton(paper) {
  const selected = samples.includes(paper.id);
  return `<button type="button" data-id="${paper.id}" aria-pressed="${selected}">${selected ? '移出纸样' : '加入纸样'}</button>`;
}

function grid(items, view) {
  return '<div class="grid">' + items.map(paper => {
    const link = url('paper/' + paper.id, view, view.path === 'samples');
    return `<article>
      <a class="swatch" style="--paper:${paper.color}" href="${link}" aria-label="查看${paper.name}"></a>
      <h2><a href="${link}">${paper.name}</a></h2>
      <p>${uses[paper.use]} · ¥${paper.price} / 包</p>
      <div class="actions">${sampleButton(paper)} <a href="${link}">查看详情</a></div>
    </article>`;
  }).join('') + '</div>';
}

function catalog(view) {
  const results = papers.filter(paper =>
    (view.use === 'all' || view.use === paper.use) && (!view.stock || paper.stock)
  );
  if (view.sort === 'price-asc') results.sort((a, b) => a.price - b.price);
  if (view.sort === 'price-desc') results.sort((a, b) => b.price - a.price);
  return `<h1>常备纸张目录</h1>
    <p>从书刊到包装，松屿为工作室提供小批量用纸。全系列为 A3 平张，到店按包购买。</p>
    <div class="filters">
      <label>用途 <select id="use">${options(uses, view.use)}</select></label>
      <label>排序 <select id="sort">${options(sorts, view.sort)}</select></label>
      <label><input type="checkbox" id="stock" ${view.stock ? 'checked' : ''}> 仅现货</label>
      <a href="#papers">重置</a>
    </div>
    <p>共 ${results.length} 款纸</p>${grid(results, view)}`;
}

function detail(paper, view) {
  const back = view.fromSamples ? 'samples' : 'papers';
  return `<a href="${url(back, view)}">← 返回${view.fromSamples ? '我的纸样' : '选纸目录'}</a>
    <section class="detail">
      <div class="swatch" style="--paper:${paper.color}"></div>
      <div>
        <h1>${paper.name}</h1>
        <p>${paper.id} · ${uses[paper.use]}</p>
        <p>${paper.note}</p>
        <p>¥${paper.price} / 包 · A3 · ${paper.gsm} g/m² · ${paper.pack} 张/包</p>
        <p>${paper.stock ? '现货，今天可取' : '暂时缺货，预计 7 个工作日到货'}</p>
        ${sampleButton(paper)}
      </div>
    </section>`;
}

function render() {
  const view = currentView();
  listLink.href = url('papers', view);
  sampleLink.href = url('samples', view);
  count.textContent = samples.length;
  const isList = view.path === 'samples' || view.fromSamples;
  listLink.setAttribute('aria-current', isList ? 'false' : 'page');
  sampleLink.setAttribute('aria-current', isList ? 'page' : 'false');
  const paper = view.path.startsWith('paper/') && byId(view.path.slice(6));
  if (view.path === 'papers') {
    main.innerHTML = catalog(view);
  } else if (view.path === 'samples') {
    main.innerHTML = `<h1>我的纸样</h1><p>到店后向店员出示纸号即可领取。清单只保存在本机浏览器。</p>` +
      (samples.length ? grid(samples.map(byId), view) : `<p>还未选择纸样。<a href="${url('papers', view)}">去选纸</a></p>`);
  } else if (paper) {
    main.innerHTML = detail(paper, view);
  } else {
    main.innerHTML = `<h1>没有找到这款纸</h1><a href="${url('papers', view)}">返回选纸目录</a>`;
  }
  document.title = main.querySelector('h1').textContent + ' · 松屿纸行';
}

main.addEventListener('change', event => {
  if (!event.target.closest('.filters')) return;
  location.hash = url('papers', {
    use: document.querySelector('#use').value,
    stock: document.querySelector('#stock').checked,
    sort: document.querySelector('#sort').value
  });
});
main.addEventListener('click', event => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;
  const id = button.dataset.id;
  const next = samples.includes(id) ? samples.filter(item => item !== id) : [...samples, id];
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    alert('本机未允许保存纸样，请开启浏览器本地存储再试。');
    return;
  }
  samples = next;
  if (currentView().path === 'samples') {
    render();
  } else {
    count.textContent = samples.length;
    button.setAttribute('aria-pressed', String(samples.includes(id)));
    button.textContent = samples.includes(id) ? '移出纸样' : '加入纸样';
  }
});
window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0, 0);
});
render();
