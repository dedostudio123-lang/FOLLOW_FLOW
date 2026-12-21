(function () {
  'use strict';

  const PACKS = [100, 200, 300, 500, 1000, 5000];

  const state = {
    step: 1,
    username: '',
    phone: '',
    pack: 0
  };

  const panels = {
    1: document.getElementById('step-1'),
    2: document.getElementById('step-2'),
    3: document.getElementById('step-3'),
    success: document.getElementById('step-success')
  };

  const stepDots = document.querySelectorAll('.step-indicator .step');
  const packsEl = document.getElementById('packs');
  const statusEl = document.getElementById('status');
  const btnSubmit = document.getElementById('btn-submit');
  const btnText = btnSubmit.querySelector('.btn-text');
  const btnLoader = btnSubmit.querySelector('.btn-loader');

  const errUsername = document.getElementById('err-username');
  const errPhone = document.getElementById('err-phone');

  function showError(el, msg) {
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
  }
  function clearErrors() {
    if (errUsername) { errUsername.hidden = true; errUsername.textContent = ''; }
    if (errPhone) { errPhone.hidden = true; errPhone.textContent = ''; }
  }

  function renderPacks() {
    packsEl.innerHTML = PACKS.map(n => `
      <div class="pack ${state.pack === n ? 'selected' : ''}" data-pack="${n}">
        <div class="pack-check">${state.pack === n ? '✓' : ''}</div>
        <div>
          <div class="pack-label">${n.toLocaleString('ar-EG')} متابع</div>
          <div class="pack-sub">باقة سريعة</div>
        </div>
      </div>
    `).join('');

    packsEl.querySelectorAll('.pack').forEach(el => {
      el.addEventListener('click', () => {
        state.pack = parseInt(el.dataset.pack, 10);
        renderPacks();
      });
    });
  }

  function goTo(step) {
    state.step = step;
    Object.values(panels).forEach(p => p && p.classList.remove('active'));
    if (step === 'success') {
      panels.success.classList.add('active');
      stepDots.forEach(d => {
        d.classList.remove('active');
        d.classList.add('done');
      });
      return;
    }
    panels[step].classList.add('active');

    stepDots.forEach(d => {
      const s = parseInt(d.dataset.step, 10);
      d.classList.remove('active', 'done');
      if (s === step) d.classList.add('active');
      else if (s < step) d.classList.add('done');
    });

    if (step === 2) {
      document.getElementById('user-summary').textContent =
        `@${state.username}  ·  ${state.phone}`;
      renderPacks();
    }

    if (step === 3) {
      document.getElementById('review-username').textContent = '@' + state.username;
      document.getElementById('review-phone').textContent = state.phone;
      document.getElementById('review-pack').textContent = state.pack.toLocaleString('ar-EG') + ' متابع';
      statusEl.textContent = '';
      statusEl.className = 'status';
    }
  }

  document.getElementById('btn-next-1').addEventListener('click', () => {
    clearErrors();
    const username = document.getElementById('username').value.trim().replace(/^@/, '');
    const phone = document.getElementById('phone').value.trim();

    let valid = true;
    if (!username || username.length < 2) {
      showError(errUsername, 'أدخل اسم مستخدم صحيح');
      valid = false;
    }
    if (!phone || phone.replace(/\s+/g, '').length < 8) {
      showError(errPhone, 'أدخل رقم هاتف صحيح (8 أرقام على الأقل)');
      valid = false;
    }
    if (!valid) return;

    state.username = username;
    state.phone = phone;
    goTo(2);
  });

  document.getElementById('btn-next-2').addEventListener('click', () => {
    if (!state.pack) {
      const existing = document.querySelector('.pack-error');
      if (!existing) {
        const p = document.createElement('p');
        p.className = 'field-error pack-error';
        p.textContent = 'اختر باقة أولاً';
        packsEl.after(p);
        setTimeout(() => p.remove(), 2500);
      }
      return;
    }
    goTo(3);
  });

  document.getElementById('btn-back-2').addEventListener('click', () => goTo(1));
  document.getElementById('btn-back-3').addEventListener('click', () => goTo(2));

  btnSubmit.addEventListener('click', async () => {
    btnSubmit.disabled = true;
    btnText.hidden = true;
    btnLoader.hidden = false;
    statusEl.textContent = 'جاري إرسال الطلب إلى تيليغرام…';
    statusEl.className = 'status';

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: state.username,
          phone: state.phone,
          pack: state.pack
        })
      });

      const data = await res.json().catch(() => ({}));

      if (data.success) {
        goTo('success');
      } else {
        statusEl.textContent = data.message || 'حدث خطأ أثناء الإرسال';
        statusEl.className = 'status error';
      }
    } catch (err) {
      console.error(err);
      statusEl.textContent = 'تعذّر الاتصال بالخادم. تحقق من الإنترنت وحاول مرة أخرى.';
      statusEl.className = 'status error';
    } finally {
      btnSubmit.disabled = false;
      btnText.hidden = false;
      btnLoader.hidden = true;
    }
  });

  document.getElementById('btn-new').addEventListener('click', () => {
    state.username = '';
    state.phone = '';
    state.pack = 0;
    document.getElementById('username').value = '';
    document.getElementById('phone').value = '';
    clearErrors();
    goTo(1);
  });

  renderPacks();
})();
