'use strict';

/* ═══════════════════════════════════════════
   1. NEBULA BACKGROUND
═══════════════════════════════════════════ */
(function initNebula() {
  const canvas = document.getElementById('nebula');
  const ctx    = canvas.getContext('2d');

  let W, H, mouse = { x: 0.5, y: 0.5 };

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX / W;
    mouse.y = e.clientY / H;
  });

  /* Nebula orbs — slow drifting blobs */
  const orbs = [
    { baseX:0.15, baseY:0.20, r:0.50, h:255, s:0.00011, ph:0.00 },
    { baseX:0.80, baseY:0.70, r:0.42, h:190, s:0.00009, ph:1.20 },
    { baseX:0.60, baseY:0.15, r:0.36, h:280, s:0.00014, ph:2.40 },
    { baseX:0.25, baseY:0.80, r:0.30, h:160, s:0.00012, ph:0.80 },
    { baseX:0.90, baseY:0.25, r:0.26, h:210, s:0.00017, ph:3.60 },
  ];

  /* Stars */
  const stars = Array.from({ length: 180 }, () => ({
    x: Math.random(), y: Math.random(),
    r: Math.random() * 0.9 + 0.2,
    a: Math.random() * 0.55 + 0.08,
    twinkleSpeed: Math.random() * 0.008 + 0.002,
    twinklePhase: Math.random() * Math.PI * 2,
  }));

  /* Shooting stars */
  const shoots = [];
  function maybeShoot() {
    if (Math.random() < 0.003) {
      shoots.push({
        x: Math.random() * W, y: Math.random() * H * 0.5,
        vx: 4 + Math.random() * 4, vy: 2 + Math.random() * 2,
        len: 80 + Math.random() * 80, life: 1.0,
      });
    }
  }

  let t = 0;
  function drawGrid() {
    /* Very subtle grid */
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = 'rgba(124,111,255,0.025)';
    ctx.lineWidth = 0.5;
    const gs = 80;
    for (let x = 0; x < W; x += gs) {
      ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke();
    }
    for (let y = 0; y < H; y += gs) {
      ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke();
    }
  }

  function loop() {
    t++;
    ctx.clearRect(0, 0, W, H);

    /* Base */
    ctx.fillStyle = '#07070f';
    ctx.fillRect(0, 0, W, H);

    drawGrid();

    /* Orbs with mouse parallax */
    orbs.forEach((o, i) => {
      const parallaxStr = 0.025 + i * 0.008;
      const ox = (o.baseX + Math.sin(t * o.s * Math.PI * 2 + o.ph) * 0.10 + (mouse.x - 0.5) * parallaxStr) * W;
      const oy = (o.baseY + Math.cos(t * o.s * Math.PI * 2 + o.ph * 0.7) * 0.09 + (mouse.y - 0.5) * parallaxStr) * H;
      const radius = o.r * Math.min(W, H);
      const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, radius);
      grad.addColorStop(0,   `hsla(${o.h},80%,55%,0.20)`);
      grad.addColorStop(0.4, `hsla(${o.h},70%,48%,0.08)`);
      grad.addColorStop(1,   `hsla(${o.h},60%,40%,0)`);
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(ox, oy, radius, 0, Math.PI * 2);
      ctx.fill();
    });

    /* Stars */
    ctx.globalCompositeOperation = 'source-over';
    stars.forEach(s => {
      const flicker = Math.sin(t * s.twinkleSpeed + s.twinklePhase) * 0.25;
      ctx.globalAlpha = Math.max(0, s.a + flicker);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    /* Shooting stars */
    maybeShoot();
    for (let i = shoots.length - 1; i >= 0; i--) {
      const sh = shoots[i];
      sh.x += sh.vx; sh.y += sh.vy; sh.life -= 0.02;
      if (sh.life <= 0) { shoots.splice(i, 1); continue; }
      const grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 10, sh.y - sh.vy * 10);
      grad.addColorStop(0, `rgba(180,170,255,${sh.life * 0.9})`);
      grad.addColorStop(1, 'rgba(180,170,255,0)');
      ctx.globalCompositeOperation = 'screen';
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.lineTo(sh.x - sh.vx * (sh.len / 8), sh.y - sh.vy * (sh.len / 8));
      ctx.stroke();
    }

    ctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(loop);
  }
  loop();

  /* Cursor glow */
  const glow = document.getElementById('cursor-glow');
  window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
})();


/* ═══════════════════════════════════════════
   2. TASK APP
═══════════════════════════════════════════ */
(function initApp() {

  /* ── State ── */
  const CAT_META = {
    all:      { label: 'All tasks',   icon: '🌐', accent: '#7c6fff' },
    work:     { label: 'Work',        icon: '💼', accent: '#7c6fff' },
    personal: { label: 'Personal',   icon: '🏠', accent: '#4ecdc4' },
    health:   { label: 'Health',     icon: '💚', accent: '#4ecdc4' },
    creative: { label: 'Creative',   icon: '✨', accent: '#ffb347' },
  };

  const PRI_COLORS = { high: '#ff5f5f', med: '#ffb347', low: '#4ecdc4' };

  let tasks = JSON.parse(localStorage.getItem('focus-tasks') || '[]');
  let activeCat    = 'all';
  let activeFilter = 'all';
  let searchQuery  = '';
  let sortMode     = 'default'; // default | priority | alpha
  let dragSrcId    = null;

  /* ── DOM refs ── */
  const taskListEl   = document.getElementById('task-list');
  const taskInput    = document.getElementById('task-input');
  const catSelect    = document.getElementById('cat-select');
  const priSelect    = document.getElementById('priority-select');
  const addBtn       = document.getElementById('add-btn');
  const searchEl     = document.getElementById('search');
  const viewTitle    = document.getElementById('view-title');
  const viewSubtitle = document.getElementById('view-subtitle');
  const sortBtn      = document.getElementById('sort-btn');
  const clearDoneBtn = document.getElementById('clear-done');
  const ringFill     = document.getElementById('ring-fill');
  const ringPct      = document.getElementById('ring-pct');
  const toastCont    = document.getElementById('toast-container');

  /* ── Inject SVG gradient defs ── */
  document.body.insertAdjacentHTML('beforeend', `
    <svg class="grad-defs" aria-hidden="true">
      <defs>
        <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stop-color="#7c6fff"/>
          <stop offset="100%" stop-color="#4ecdc4"/>
        </linearGradient>
      </defs>
    </svg>
  `);

  /* ── Persist ── */
  function save() { localStorage.setItem('focus-tasks', JSON.stringify(tasks)); }

  /* ── Toast ── */
  function toast(msg, color = '#7c6fff') {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<div class="toast-dot" style="background:${color}"></div>${msg}`;
    toastCont.appendChild(el);
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => el.remove(), 260);
    }, 2400);
  }

  /* ── Add task ── */
  function addTask() {
    const text = taskInput.value.trim();
    if (!text) { taskInput.focus(); return; }
    const cat = catSelect.value;
    const pri = priSelect.value;
    tasks.unshift({ id: Date.now(), text, cat, pri, done: false, created: Date.now() });
    taskInput.value = '';
    taskInput.focus();
    save(); render();
    toast('Task added ✓');
  }

  /* ── Toggle ── */
  function toggleTask(id) {
    const t = tasks.find(t => t.id === id);
    if (!t) return;
    t.done = !t.done;
    save(); render();
    if (t.done) toast('Nice work! Task completed 🎉', '#4ecdc4');
  }

  /* ── Delete ── */
  function deleteTask(id) {
    const el = taskListEl.querySelector(`[data-id="${id}"]`);
    if (el) {
      el.style.transition = 'opacity 0.18s, transform 0.18s';
      el.style.opacity = '0'; el.style.transform = 'translateX(20px)';
      setTimeout(() => { tasks = tasks.filter(t => t.id !== id); save(); render(); }, 190);
    }
  }

  /* ── Computed list ── */
  function getVisible() {
    let list = [...tasks];
    if (activeCat !== 'all') list = list.filter(t => t.cat === activeCat);
    if (activeFilter === 'active') list = list.filter(t => !t.done);
    if (activeFilter === 'done')   list = list.filter(t =>  t.done);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(t => t.text.toLowerCase().includes(q));
    }
    if (sortMode === 'priority') {
      const ORD = { high: 0, med: 1, low: 2 };
      list.sort((a, b) => ORD[a.pri] - ORD[b.pri]);
    } else if (sortMode === 'alpha') {
      list.sort((a, b) => a.text.localeCompare(b.text));
    }
    return list;
  }

  /* ── Update counts ── */
  function updateCounts() {
    const cats = ['work','personal','health','creative'];
    document.getElementById('count-all').textContent = tasks.length;
    cats.forEach(c => {
      document.getElementById(`count-${c}`).textContent = tasks.filter(t => t.cat === c).length;
    });
  }

  /* ── Update ring ── */
  function updateRing() {
    const total = tasks.length;
    const done  = tasks.filter(t => t.done).length;
    const pct   = total === 0 ? 0 : Math.round((done / total) * 100);
    const circ  = 201;
    ringFill.style.strokeDashoffset = circ - (circ * pct / 100);
    ringPct.textContent = pct + '%';
  }

  /* ── Update header ── */
  function updateHeader() {
    const meta = CAT_META[activeCat];
    viewTitle.textContent = meta.label;
    const total  = tasks.filter(t => activeCat === 'all' || t.cat === activeCat).length;
    const left   = tasks.filter(t => (activeCat === 'all' || t.cat === activeCat) && !t.done).length;
    viewSubtitle.textContent = total === 0 ? 'No tasks yet' : `${left} remaining · ${total} total`;
  }

  /* ── Render ── */
  function render() {
    updateCounts();
    updateRing();
    updateHeader();

    const visible = getVisible();
    taskListEl.innerHTML = '';

    if (visible.length === 0) {
      const div = document.createElement('div');
      div.className = 'empty-state';
      const msg = searchQuery ? 'No tasks match your search.' : 'Nothing here — add a task below.';
      div.innerHTML = `<div class="empty-icon">📋</div><p>${msg}</p>`;
      taskListEl.appendChild(div);
      return;
    }

    visible.forEach(t => {
      const li = document.createElement('li');
      li.className = 'task-item' + (t.done ? ' done-item' : '');
      li.setAttribute('data-id', t.id);
      li.setAttribute('draggable', 'true');
      li.style.setProperty('--item-accent', PRI_COLORS[t.pri]);

      li.innerHTML = `
        <div class="chk ${t.done ? 'checked' : ''}" role="checkbox" aria-checked="${t.done}" tabindex="0"></div>
        <div class="task-body">
          <div class="task-text">${escHtml(t.text)}</div>
          <div class="task-meta">
            <span class="tag">${CAT_META[t.cat]?.icon || ''} ${t.cat}</span>
            <span class="priority-badge pri-${t.pri}">${t.pri}</span>
          </div>
        </div>
        <div class="task-actions">
          <button class="act-btn del" title="Delete" aria-label="Delete task">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 2l9 9M11 2l-9 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      `;

      const chk = li.querySelector('.chk');
      chk.addEventListener('click', () => toggleTask(t.id));
      chk.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') toggleTask(t.id); });
      li.querySelector('.act-btn.del').addEventListener('click', e => { e.stopPropagation(); deleteTask(t.id); });

      /* Drag-to-reorder */
      li.addEventListener('dragstart', e => {
        dragSrcId = t.id;
        e.dataTransfer.effectAllowed = 'move';
        setTimeout(() => li.classList.add('dragging'), 0);
      });
      li.addEventListener('dragend', () => { li.classList.remove('dragging'); dragSrcId = null; });
      li.addEventListener('dragover', e => { e.preventDefault(); li.classList.add('drag-over'); });
      li.addEventListener('dragleave', () => li.classList.remove('drag-over'));
      li.addEventListener('drop', e => {
        e.preventDefault();
        li.classList.remove('drag-over');
        if (dragSrcId && dragSrcId !== t.id) {
          const fromIdx = tasks.findIndex(x => x.id === dragSrcId);
          const toIdx   = tasks.findIndex(x => x.id === t.id);
          if (fromIdx !== -1 && toIdx !== -1) {
            const [moved] = tasks.splice(fromIdx, 1);
            tasks.splice(toIdx, 0, moved);
            save(); render();
          }
        }
      });

      taskListEl.appendChild(li);
    });
  }

  /* ── Escape HTML ── */
  function escHtml(s) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  /* ── Event bindings ── */
  addBtn.addEventListener('click', addTask);
  taskInput.addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });

  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render();
    });
  });

  document.querySelectorAll('.pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll('.pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render();
    });
  });

  searchEl.addEventListener('input', () => {
    searchQuery = searchEl.value.trim();
    render();
  });

  clearDoneBtn.addEventListener('click', () => {
    const n = tasks.filter(t => t.done).length;
    tasks = tasks.filter(t => !t.done);
    save(); render();
    if (n > 0) toast(`Cleared ${n} completed task${n !== 1 ? 's' : ''}`, '#ff5f5f');
  });

  sortBtn.addEventListener('click', () => {
    const modes = ['default','priority','alpha'];
    sortMode = modes[(modes.indexOf(sortMode) + 1) % modes.length];
    const labels = { default: 'Default order', priority: 'Sorted by priority', alpha: 'Sorted A→Z' };
    toast(labels[sortMode]);
    render();
  });

  /* ── Keyboard shortcuts ── */
  window.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
    if (e.key === 'n' || e.key === 'N') {
      e.preventDefault(); taskInput.focus();
    }
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault(); taskInput.focus();
    }
    if (e.key === 'Delete' || e.key === 'Backspace') {
      const n = tasks.filter(t => t.done).length;
      if (n > 0) {
        tasks = tasks.filter(t => !t.done);
        save(); render();
        toast(`Cleared ${n} completed task${n !== 1 ? 's' : ''}`, '#ff5f5f');
      }
    }
  });

  /* ── Seed demo tasks if empty ── */
  if (tasks.length === 0) {
    tasks = [
      { id: Date.now() + 1, text: 'Review Q3 project report',     cat: 'work',     pri: 'high', done: false, created: Date.now() },
      { id: Date.now() + 2, text: 'Morning run — 5 km',           cat: 'health',   pri: 'med',  done: true,  created: Date.now() },
      { id: Date.now() + 3, text: 'Sketch logo concepts',         cat: 'creative', pri: 'low',  done: false, created: Date.now() },
      { id: Date.now() + 4, text: 'Buy groceries',                cat: 'personal', pri: 'med',  done: false, created: Date.now() },
      { id: Date.now() + 5, text: 'Ship v2.0 feature branch',     cat: 'work',     pri: 'high', done: false, created: Date.now() },
    ];
    save();
  }

  render();

})();