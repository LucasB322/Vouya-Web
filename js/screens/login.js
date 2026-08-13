import { Store } from '../store/store.js';
import { Router } from '../router/router.js';
import { showToast } from '../components/toast.js';
import { openSheet, closeSheet } from '../components/sheet.js';
import { qs, qsa, vibrate } from '../utils/dom.js';
import { setFieldError, clearFieldError, isValidEmail } from '../utils/validate.js';

/* ── Password strength helpers ── */
const PW_CLASS = ['', 'weak', 'fair', 'good', 'strong'];
const PW_LABEL = ['', 'Weak', 'Fair', 'Good', 'Strong'];

function calcPwScore(pw) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(4, s);
}

function updatePwStrength(pw) {
  const score = pw.length === 0 ? 0 : calcPwScore(pw);
  [1, 2, 3, 4].forEach(i => {
    const bar = qs(`#pwb${i}`);
    if (!bar) return;
    bar.className = 'pw-bar';
    if (i <= score) bar.classList.add(PW_CLASS[score]);
  });
  const lbl = qs('#pw-label');
  if (lbl) lbl.textContent = pw.length > 0 ? PW_LABEL[score] : '';
}

function goHomeAfterAuth(welcomeMessage) {
  Router.clearHistory();
  Router.go('home', { pushHistory: false });
  setTimeout(() => showToast(welcomeMessage), 350);
}

export function initLogin() {
  const tabs    = qsa('.login__tab');
  const fSignin = qs('#login-form');
  const fSignup = qs('#signup-form');

  /* ── Tabs: sign in <-> create account ── */
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      const isSignup = tab.dataset.loginTab === 'signup';
      if (fSignin) fSignin.style.display = isSignup ? 'none' : 'flex';
      if (fSignup) fSignup.style.display = isSignup ? 'flex' : 'none';
    });
  });

  /* ── Password visibility toggles ── */
  qs('#toggle-pass')?.addEventListener('click', () => {
    const inp = qs('#login-pass');
    const showing = inp.type === 'text';
    inp.type = showing ? 'password' : 'text';
  });
  qs('#toggle-signup-pass')?.addEventListener('click', () => {
    const inp = qs('#signup-pass');
    const showing = inp.type === 'text';
    inp.type = showing ? 'password' : 'text';
  });

  /* ── Clear errors as the person types ── */
  qs('#login-email')?.addEventListener('input', () => clearFieldError('login-email'));
  qs('#login-pass')?.addEventListener('input', () => clearFieldError('login-pass'));
  ['signup-fname', 'signup-lname', 'signup-email', 'signup-pass2']
    .forEach(id => qs(`#${id}`)?.addEventListener('input', () => clearFieldError(id)));

  /* ── Live password strength meter (signup) ── */
  qs('#signup-pass')?.addEventListener('input', (e) => {
    updatePwStrength(e.target.value);
    clearFieldError('signup-pass');
  });

  /* ── SIGN IN submit ── */
  fSignin?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = qs('#login-submit');
    if (btn.classList.contains('is-loading')) return;

    const email = qs('#login-email').value.trim();
    const pass = qs('#login-pass').value;

    let valid = true;
    if (!isValidEmail(email)) { setFieldError('login-email'); valid = false; } else clearFieldError('login-email');
    if (pass.length < 6) { setFieldError('login-pass'); valid = false; } else clearFieldError('login-pass');
    if (!valid) { vibrate(20); return; }

    btn.classList.add('is-loading');
    setTimeout(() => {
      btn.classList.remove('is-loading');
      goHomeAfterAuth(`Welcome back, ${Store.getState().profile.name.split(' ')[0]} 👋`);
    }, 1100);
  });

  /* ── SIGN UP submit ── */
  fSignup?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = qs('#signup-submit');
    if (btn.classList.contains('is-loading')) return;

    const fname = qs('#signup-fname').value.trim();
    const lname = qs('#signup-lname').value.trim();
    const email = qs('#signup-email').value.trim();
    const pass = qs('#signup-pass').value;
    const pass2 = qs('#signup-pass2').value;
    const terms = qs('#signup-terms').checked;

    let valid = true;
    if (!fname) { setFieldError('signup-fname'); valid = false; } else clearFieldError('signup-fname');
    if (!lname) { setFieldError('signup-lname'); valid = false; } else clearFieldError('signup-lname');
    if (!isValidEmail(email)) { setFieldError('signup-email'); valid = false; } else clearFieldError('signup-email');
    if (pass.length < 8) { setFieldError('signup-pass'); valid = false; } else clearFieldError('signup-pass');
    if (pass !== pass2) { setFieldError('signup-pass2'); valid = false; } else clearFieldError('signup-pass2');

    const termsErr = qs('#signup-terms-error');
    if (!terms) { if (termsErr) termsErr.hidden = false; valid = false; }
    else if (termsErr) termsErr.hidden = true;

    if (!valid) { vibrate(20); return; }

    btn.classList.add('is-loading');
    setTimeout(() => {
      btn.classList.remove('is-loading');

      Store.setState(s => ({
        profile: {
          ...s.profile,
          name: `${fname} ${lname}`,
          tier: 'Explorer',
          memberSince: new Date().getFullYear(),
          rating: 5.0,
        },
      }));

      goHomeAfterAuth(`Welcome to Vouya, ${fname}! 🎉`);
    }, 1200);
  });

  /* ── Social sign-in (simulated) ── */
  qs('#btn-google')?.addEventListener('click', () => {
    setTimeout(() => goHomeAfterAuth(`Signed in with Google · Welcome, ${Store.getState().profile.name.split(' ')[0]} 👋`), 700);
  });
  qs('#btn-apple')?.addEventListener('click', () => {
    setTimeout(() => goHomeAfterAuth(`Signed in with Apple · Welcome, ${Store.getState().profile.name.split(' ')[0]} 👋`), 700);
  });

  /* ── Forgot password sheet ── */
  qs('#forgot-btn')?.addEventListener('click', () => {
    const form = qs('#forgot-form');
    const success = qs('#forgot-success');
    if (form) form.hidden = false;
    if (success) success.hidden = true;
    const fe = qs('#forgot-email');
    if (fe) fe.value = qs('#login-email')?.value || '';
    openSheet('forgot');
  });
  qs('#forgot-cancel')?.addEventListener('click', () => closeSheet('forgot'));
  qs('#forgot-close')?.addEventListener('click', () => closeSheet('forgot'));
  qs('#forgot-backdrop')?.addEventListener('click', () => closeSheet('forgot'));

  qs('#forgot-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = qs('#forgot-submit');
    const email = qs('#forgot-email').value.trim();

    if (!isValidEmail(email)) { setFieldError('forgot-email'); return; }
    clearFieldError('forgot-email');

    btn.classList.add('is-loading');
    setTimeout(() => {
      btn.classList.remove('is-loading');
      const sentTo = qs('#forgot-sent-to');
      if (sentTo) sentTo.textContent = email;
      qs('#forgot-form').hidden = true;
      qs('#forgot-success').hidden = false;
    }, 900);
  });
}
