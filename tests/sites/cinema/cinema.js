const STORAGE_KEY = 'baita_seats_v1';

const SCREENINGS = [
  {
    id: 'BT-01',
    day: '12/25 周五',
    time: '19:30',
    end: '23:27',
    title: '牯岭街少年杀人事件',
    orig: 'A Brighter Summer Day',
    director: '杨德昌',
    year: 1991,
    runtime: 237,
    format: '4K 修复',
    program: '修复经典',
    lang: '国语 / 闽南语 · 中字',
    price: 58,
    note: '中场休息 10 分钟',
    taken: ['A1','A2','A8','A9','B1','B2','B3','B4','B5','B6','B7','B8','B9','C1','C2','C3','C4','C5','C6','C7','C8','C9','D3','D4','D5']
  },
  {
    id: 'BT-02',
    day: '12/25 周五',
    time: '22:15',
    end: '23:57',
    title: '重庆森林',
    orig: 'Chungking Express',
    director: '王家卫',
    year: 1994,
    runtime: 102,
    format: '35mm 胶片',
    program: '午夜胶片',
    lang: '粤语 · 中字',
    price: 52,
    note: '原版胶片拷贝，画面有轻微划痕',
    taken: ['A4','A5','B2','B3','B6','B7','C2','C3','C4','C5','C6','C7','D2','D3','D6','D7']
  },
  {
    id: 'BT-03',
    day: '12/26 周六',
    time: '14:00',
    end: '16:53',
    title: '一一',
    orig: 'Yi Yi',
    director: '杨德昌',
    year: 2000,
    runtime: 173,
    format: '4K 修复',
    program: '修复经典',
    lang: '国语 · 中字',
    price: 58,
    note: '',
    taken: ['A1','A2','A3','A4','A5','A6','A7','A8','B1','B2','B3','B4','B5','B6','B7','B8','B9','C1','C2','C3','C4','C5','C6','C7','C8','C9','D1','D2','D4','D5','D6','D7']
  },
  {
    id: 'BT-04',
    day: '12/26 周六',
    time: '17:30',
    end: '19:50',
    title: '南方车站的聚会',
    orig: 'The Wild Goose Lake',
    director: '刁亦男',
    year: 2019,
    runtime: 113,
    format: '数字',
    program: '新导演映后',
    lang: '武汉话 · 中字',
    price: 68,
    note: '映后 25 分钟主创交流',
    taken: ['A1','A2','A3','A4','A5','A6','A7','A8','A9','B1','B2','B3','B4','B5','B6','B7','B8','B9','C1','C2','C3','C4','C5','C6','C7','C8','C9','D1','D2','D3','D4','D5','D6','D7','D8','D9']
  },
  {
    id: 'BT-05',
    day: '12/26 周六',
    time: '20:30',
    end: '22:08',
    title: '花样年华',
    orig: 'In the Mood for Love',
    director: '王家卫',
    year: 2000,
    runtime: 98,
    format: '4K 修复',
    program: '修复经典',
    lang: '粤语 · 中字',
    price: 55,
    note: '',
    taken: ['A3','A4','A5','B3','B4','B5','B6','B7','C2','C3','C4','C5','C6','C7','C8','D3','D4','D5','D6','D7','D8','D9']
  },
  {
    id: 'BT-06',
    day: '12/27 周日',
    time: '14:30',
    end: '16:37',
    title: '海街日记',
    orig: 'Our Little Sister',
    director: '是枝裕和',
    year: 2015,
    runtime: 127,
    format: '数字',
    program: '修复经典',
    lang: '日语 · 中字',
    price: 48,
    note: '',
    taken: ['B4','B5','B6','C3','C4','C5','C6','C7','D4','D5','D6','D7','D8','D9']
  },
  {
    id: 'BT-07',
    day: '12/27 周日',
    time: '17:30',
    end: '19:45',
    title: '路边野餐',
    orig: 'Kaili Blues',
    director: '毕赣',
    year: 2015,
    runtime: 110,
    format: '数字',
    program: '新导演映后',
    lang: '贵州话 · 中字',
    price: 65,
    note: '映后 25 分钟剪辑师交流',
    taken: ['A1','A2','A3','A4','A5','A6','A7','B1','B2','B3','B4','B5','B6','B7','B8','C1','C2','C3','C4','C5','C6','C7','C8','D2','D3','D4','D5','D6','D7']
  },
  {
    id: 'BT-08',
    day: '12/27 周日',
    time: '20:15',
    end: '21:53',
    title: '旺角卡门',
    orig: 'As Tears Go By',
    director: '王家卫',
    year: 1988,
    runtime: 98,
    format: '35mm 胶片',
    program: '午夜胶片',
    lang: '粤语 · 中字',
    price: 52,
    note: '35mm 胶片放映',
    taken: ['A5','A6','B3','B4','B5','B6','B7','C3','C4','C5','C6','C7','D3','D4','D5','D6','D7']
  },
  {
    id: 'BT-09',
    day: '12/29 周二',
    time: '19:30',
    end: '21:46',
    title: '东京物语',
    orig: 'Tokyo Story',
    director: '小津安二郎',
    year: 1953,
    runtime: 136,
    format: '4K 修复',
    program: '修复经典',
    lang: '日语 · 中字',
    price: 50,
    note: '',
    taken: ['B4','B5','B6','C4','C5','C6','C7','D4','D5','D6','D7']
  }
];

const ROWS = ['A', 'B', 'C', 'D'];
const COLS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const state = { day: '全部', program: '全部', onlyAvail: false, picked: [], name: '' };

function loadReservations() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveReservations(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  updateCount();
}

function updateCount() {
  const el = document.getElementById('mine-count');
  if (el) el.textContent = String(loadReservations().length);
}

function seatStatus(sc) {
  const taken = new Set(sc.taken);
  const mine = new Set();
  for (const r of loadReservations()) {
    if (r.screeningId === sc.id) {
      for (const s of r.seats || []) mine.add(s);
    }
  }
  const left = 36 - new Set([...taken, ...mine]).size;
  return { taken, mine, left };
}

function renderSchedule() {
  const days = ['全部', ...new Set(SCREENINGS.map(s => s.day))];
  const progs = ['全部', ...new Set(SCREENINGS.map(s => s.program))];
  const rows = SCREENINGS.filter(s => {
    if (state.day !== '全部' && s.day !== state.day) return false;
    if (state.program !== '全部' && s.program !== state.program) return false;
    if (state.onlyAvail && seatStatus(s).left <= 0) return false;
    return true;
  });

  const app = document.getElementById('app');
  app.innerHTML = `
    <h1>十二月排片表</h1>
    <div class="filter-box">
      <span>日期：</span>
      ${days.map(d => `<button data-day="${d}" class="${state.day === d ? 'on' : ''}">${d}</button>`).join('')}
      <span>单元：</span>
      ${progs.map(p => `<button data-prog="${p}" class="${state.program === p ? 'on' : ''}">${p}</button>`).join('')}
      <label><input type="checkbox" id="only-avail" ${state.onlyAvail ? 'checked' : ''}> 只看有座</label>
    </div>
    <table class="sched">
      <thead>
        <tr><th>时间</th><th>片名 / 导演</th><th>单元与制式</th><th>票价</th><th>余座</th><th>操作</th></tr>
      </thead>
      <tbody>
        ${rows.map(s => {
          const { left } = seatStatus(s);
          return `<tr>
            <td>${s.day}<br><b>${s.time}</b>–${s.end}</td>
            <td><b>${s.title}</b> (${s.year})<br><small>${s.director} · ${s.runtime} 分钟 · ${s.lang}${s.note ? ' · ' + s.note : ''}</small></td>
            <td>${s.program}<br><small>${s.format}</small></td>
            <td>¥${s.price}</td>
            <td class="${left === 0 ? 'full' : ''}">${left === 0 ? '已满' : '剩 ' + left + ' 座'}</td>
            <td><a class="btn" href="#screening/${s.id}">${left === 0 ? '查看' : '选座留座'}</a></td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>
  `;

  app.querySelectorAll('[data-day]').forEach(b => b.onclick = () => { state.day = b.dataset.day; renderSchedule(); });
  app.querySelectorAll('[data-prog]').forEach(b => b.onclick = () => { state.program = b.dataset.prog; renderSchedule(); });
  const cb = document.getElementById('only-avail');
  if (cb) cb.onchange = () => { state.onlyAvail = cb.checked; renderSchedule(); };
}

function renderScreening(id) {
  const sc = SCREENINGS.find(s => s.id === id);
  const app = document.getElementById('app');
  if (!sc) {
    app.innerHTML = `<p>未找到该场次。</p><a class="btn sec" href="#schedule">返回排片表</a>`;
    return;
  }
  const { taken, mine, left } = seatStatus(sc);
  state.picked = state.picked.filter(x => !taken.has(x) && !mine.has(x));

  app.innerHTML = `
    <p><a href="#schedule">← 返回排片表</a></p>
    <h1>${sc.title} <small>${sc.orig} (${sc.year})</small></h1>
    <p>${sc.day} ${sc.time}–${sc.end} · ${sc.director} · ${sc.format} · ${sc.lang} · ¥${sc.price} / 张</p>
    ${sc.note ? `<p>说明：${sc.note}</p>` : ''}
    <p>银幕方向（1 号小厅 · 剩 ${left} 座，每单最多留 4 座）</p>
    <div class="seat-grid">
      ${ROWS.flatMap(r => COLS.map(c => {
        const code = r + c;
        const cls = mine.has(code) ? 'mine' : taken.has(code) ? 'taken' : state.picked.includes(code) ? 'picked' : '';
        return `<button class="seat ${cls}" data-seat="${code}" ${taken.has(code) || mine.has(code) ? 'disabled' : ''}>${code}</button>`;
      })).join('')}
    </div>
    <p>已选：${state.picked.length ? state.picked.join('、') + '（合计 ¥' + (state.picked.length * sc.price) + '）' : '未选座'}</p>
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
      <input id="guest-name" placeholder="取票称呼" value="${state.name}" style="padding:6px 8px;border:1px solid #bbb">
      <button id="confirm-btn" class="btn" ${state.picked.length ? '' : 'disabled'}>确认留座</button>
    </div>
    <p id="msg" style="color:#2e7d32"></p>
  `;

  app.querySelectorAll('[data-seat]').forEach(b => {
    b.onclick = () => {
      const code = b.dataset.seat;
      if (state.picked.includes(code)) state.picked = state.picked.filter(x => x !== code);
      else if (state.picked.length < 4) state.picked.push(code);
      renderScreening(id);
    };
  });
  const inp = document.getElementById('guest-name');
  inp.oninput = () => { state.name = inp.value; };
  document.getElementById('confirm-btn').onclick = () => {
    const name = (state.name || '').trim() || '匿名观众';
    const list = loadReservations();
    list.push({ id: 'R-' + Date.now().toString().slice(-4), screeningId: sc.id, seats: [...state.picked], name });
    saveReservations(list);
    state.picked = [];
    renderScreening(id);
    document.getElementById('msg').textContent = '已留座，可在“我的留座”查看核销。';
  };
}

function renderMine() {
  const list = loadReservations();
  const app = document.getElementById('app');
  app.innerHTML = `
    <h1>我的留座</h1>
    ${!list.length ? '<p>还没有留座记录。<a href="#schedule">去选场次</a></p>' : list.map(r => {
      const sc = SCREENINGS.find(s => s.id === r.screeningId);
      return `<div class="card-item">
        <div>
          <b>${sc ? sc.title : r.screeningId}</b>（${r.id}）<br>
          <small>${sc ? `${sc.day} ${sc.time} · ${sc.format}` : ''} · 座位：${(r.seats || []).join('、')} · 称呼：${r.name} · 现场付 ¥${sc ? sc.price * (r.seats || []).length : 0}</small>
        </div>
        <button class="btn sec" data-cancel="${r.id}">取消留座</button>
      </div>`;
    }).join('')}
  `;
  app.querySelectorAll('[data-cancel]').forEach(b => {
    b.onclick = () => {
      const next = loadReservations().filter(r => r.id !== b.dataset.cancel);
      saveReservations(next);
      renderMine();
    };
  });
}

function route() {
  updateCount();
  const h = location.hash || '#schedule';
  document.getElementById('nav-schedule').classList.toggle('active', h === '#schedule' || h.startsWith('#screening/'));
  document.getElementById('nav-mine').classList.toggle('active', h === '#mine');
  if (h === '#mine') return renderMine();
  if (h.startsWith('#screening/')) {
    state.picked = [];
    return renderScreening(h.slice('#screening/'.length));
  }
  renderSchedule();
}

window.addEventListener('hashchange', route);
route();
