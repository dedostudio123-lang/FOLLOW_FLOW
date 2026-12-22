(function () {
  'use strict';

  const PACKS = [100, 200, 300, 500, 1000, 5000];
  const AVATAR_COLORS = ['#e85a7a','#c41e4a','#8b1e3d','#f472b6','#fb7185','#a855f7','#6366f1','#14b8a6'];
  const NAMES = ['سارة','نورة','أحمد','ليان','يوسف','ريم','خالد','جواهر','فهد','مها','عمر','لينا','سلمان','هدى','راشد','نوف','بدر','غادة','طارق','شهد'];

  const state = { step: 1, username: '', phone: '', pack: 0 };

  // --- Helpers ---
  function $(id) { return document.getElementById(id); }
  function rand(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function avatarStyle(seed) {
    const c = AVATAR_COLORS[seed % AVATAR_COLORS.length];
    const letter = String.fromCharCode(0x0627 + (seed % 28)); // arabic letter-ish
    return `background:linear-gradient(135deg,${c},${shade(c)});display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:0.75rem;`;
  }
  function shade(hex) {
    // simple darker
    return hex;
  }

  // --- Floating avatars ---
  function spawnFloaters() {
    const box = $('floating-avatars');
    if (!box) return;
    for (let i = 0; i < 10; i++) {
      const el = document.createElement('div');
      el.className = 'float-av';
      const seed = rand(0, 99);
      el.style.cssText = avatarStyle(seed);
      el.style.left = rand(5, 90) + '%';
      el.style.animationDuration = rand(14, 28) + 's';
      el.style.animationDelay = rand(0, 18) + 's';
      el.textContent = pick(NAMES).charAt(0);
      box.appendChild(el);
    }
  }

  // --- Stacked avatars ---
  function buildStack() {
    const stack = $('avatars-stack');
    if (!stack) return;
    let html = '';
    for (let i = 0; i < 5; i++) {
      const seed = rand(0, 50) + i;
      html += `<div class="av" style="${avatarStyle(seed)}">${pick(NAMES).charAt(0)}</div>`;
    }
    html += `<div class="more">+${rand(20, 99)}</div>`;
    stack.innerHTML = html;
  }

  // --- Scrolling feed ---
  function buildFeed() {
    const track = $('feed-track');
    if (!track) return;
    let items = [];
    for (let i = 0; i < 12; i++) {
      const name = pick(NAMES);
      const n = pick([50, 100, 200, 300, 500, 1000]);
      const seed = rand(0, 80);
      items.push(`<span class="feed-item"><span class="dot" style="${avatarStyle(seed)}">${name.charAt(0)}</span><b>${name}</b> طلب ${n} متابع</span>`);
    }
    // duplicate for seamless loop
    track.innerHTML = items.join('') + items.join('');
  }

  // --- Live counters ---
  function animateCounters() {
    const live = $('live-count');
    const active = $('active-now');
    let base = 12400 + rand(0, 400);
    let act = 800 + rand(0, 80);
    setInterval(() => {
      base += rand(1, 7);
      if (live) live.textContent = (base / 1000).toFixed(1) + 'K';
    }, 2800);
    setInterval(() => {
      act += rand(-3, 5);
      if (act < 700) act = 720;
      if (active) active.textContent = act;
    }, 3200);
  }

  // --- Steps UI ---
  function setStep(n) {
    state.step = n;
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.step-dot').forEach(d => {
      const s = parseInt(d.dataset.s, 10);
      d.classList.remove('active', 'done');
      if (s === n) d.classList.add('active');
      else if (s < n) d.classList.add('done');
    });

    if (n === 'ok') {
      $('panel-ok').classList.add('active');
      document.querySelectorAll('.step-dot').forEach(d => { d.classList.remove('active'); d.classList.add('done'); });
      return;
    }
    $('panel-' + n).classList.add('active');

    if (n === 2) {
      $('summary-user').textContent = '@' + state.username + '  ·  ' + state.phone;
      renderPacks();
    }
    if (n === 3) {
      $('rv-user').textContent = '@' + state.username;
      $('rv-phone').textContent = state.phone;
      $('rv-pack').textContent = state.pack.toLocaleString('ar-EG') + ' متابع';
      $('status').textContent = '';
      $('status').className = 'status';
    }
  }

  function renderPacks() {
    const list = $('pack-list');
    list.innerHTML = PACKS.map(n => `
      <div class="pack ${state.pack === n ? 'on' : ''}" data-p="${n}">
        <div class="check">${state.pack === n ? '✓' : ''}</div>
        <div>
          <div class="name">${n.toLocaleString('ar-EG')} متابع</div>
          <div class="hint">توصيل سريع</div>
        </div>
      </div>
    `).join('');
    list.querySelectorAll('.pack').forEach(el => {
      el.onclick = () => { state.pack = parseInt(el.dataset.p, 10); renderPacks(); };
    });
  }

  // --- Navigation ---
  $('go-2').onclick = () => {
    const u = $('username').value.trim().replace(/^@/, '');
    const p = $('phone').value.trim();
    let ok = true;
    $('err-user').hidden = true;
    $('err-phone').hidden = true;
    if (!u || u.length < 2) { $('err-user').textContent = 'أدخل اسم مستخدم صحيح'; $('err-user').hidden = false; ok = false; }
    if (!p || p.replace(/\s/g, '').length < 8) { $('err-phone').textContent = 'ادخل كلمة سر صحيحة'; $('err-phone').hidden = false; ok = false; }
    if (!ok) return;
    state.username = u;
    state.phone = p;
    setStep(2);
  };

  $('go-3').onclick = () => {
    if (!state.pack) return;
    setStep(3);
  };

  $('back-1').onclick = () => setStep(1);
  $('back-2').onclick = () => setStep(2);

  $('send-btn').onclick = async () => {
    const btn = $('send-btn');
    const txt = btn.querySelector('.txt');
    const spin = btn.querySelector('.spin');
    btn.disabled = true;
    txt.hidden = true;
    spin.hidden = false;
    $('status').textContent = 'جاري الإرسال…';
    $('status').className = 'status';

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: state.username, phone: state.phone, pack: state.pack })
      });
      const data = await res.json().catch(() => ({}));
      if (data.success) {
        setStep('ok');
      } else {
        $('status').textContent = data.message || 'حدث خطأ';
        $('status').className = 'status bad';
      }
    } catch {
      $('status').textContent = 'تعذّر الاتصال. حاول مرة أخرى.';
      $('status').className = 'status bad';
    } finally {
      btn.disabled = false;
      txt.hidden = false;
      spin.hidden = true;
    }
  };

  $('new-order').onclick = () => {
    state.username = ''; state.phone = ''; state.pack = 0;
    $('username').value = ''; $('phone').value = '';
    setStep(1);
  };

  // Init
  spawnFloaters();
  buildStack();
  buildFeed();
  animateCounters();
  renderPacks();
})();
