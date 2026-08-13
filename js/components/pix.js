import { Store } from '../store/store.js';
import { CURRENCIES } from '../screens/currency.js';
import { updateSettings } from '../store/actions.js';
import { openSheet, closeSheet } from './sheet.js';
import { showToast } from './toast.js';
import { qs, qsa, vibrate } from '../utils/dom.js';
import { uid } from '../utils/format.js';

let _onSuccess = null;
let _payload = '';
let _amountBRL = 0;
let _mode = 'pay'; // 'pay' (real checkout, has an amount) | 'preview' (just showing your own key)
let _autoConfirmTimer = null;
let _countdownTimer = null;

const WAIT_MS = 4200;
const COUNTDOWN_START = 10 * 60; // 10:00, mm:ss — matches a real Pix QR's usual validity window

/* ── EMV / BR Code (Pix) payload — real spec, so the QR is genuinely decodable ── */
function crc16ccitt(str) {
  let crc = 0xFFFF;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xFFFF : (crc << 1) & 0xFFFF;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function emv(id, value) {
  return `${id}${String(value.length).padStart(2, '0')}${value}`;
}

function buildPixPayload({ key, name, city, amountBRL, txid }) {
  const merchantAccount = emv('26', emv('00', 'br.gov.bcb.pix') + emv('01', key));
  const amountField = amountBRL ? emv('54', amountBRL.toFixed(2)) : '';
  const additionalData = emv('62', emv('05', txid.slice(0, 25) || '***'));
  const body =
    emv('00', '01') +
    merchantAccount +
    emv('52', '0000') +
    emv('53', '986') +
    amountField +
    emv('58', 'BR') +
    emv('59', name.slice(0, 25)) +
    emv('60', city.slice(0, 15)) +
    additionalData +
    '6304';
  return body + crc16ccitt(body);
}

export function initPix() {
  qs('#pix-backdrop')?.addEventListener('click', handleCancel);
  qs('#pix-close')?.addEventListener('click', handleCancel);

  qs('#pix-copy-btn')?.addEventListener('click', copyPayload);

  qsa('[data-pix-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.pixTab));
  });

  qs('#pix-change-key-btn')?.addEventListener('click', () => {
    const input = qs('#pix-key-input');
    input.value = Store.getState().settings.pixKey || '';
    qs('#pix-key-line').hidden = true;
    qs('#pix-key-edit-form').hidden = false;
    input.focus();
  });

  qs('#pix-key-edit-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = qs('#pix-key-input').value.trim();
    if (!value) return;
    updateSettings({ pixKey: value });
    qs('#pix-key-edit-form').hidden = true;
    qs('#pix-key-line').hidden = false;
    vibrate(10);
    showToast('Pix key updated');
    // regenerate the code/QR so it reflects the new key immediately
    if (_mode === 'preview') previewPixKey(); else regenerate();
  });
}

/** Opens the Pix sheet for a real charge of amountUsd, and calls onSuccess() once "paid". */
export function payWithPix({ amountUsd, onSuccess }) {
  _mode = 'pay';
  _onSuccess = onSuccess;
  const brl = CURRENCIES.find(c => c.code === 'BRL');
  _amountBRL = Math.round(amountUsd * brl.rate * 100) / 100;

  qs('#pix-sheet-title').textContent = 'Pay with Pix';
  qs('#pix-amount-row').hidden = false;
  qs('#pix-amount').textContent = `R$ ${_amountBRL.toFixed(2).replace('.', ',')}`;
  qs('#pix-change-key-btn').hidden = true;

  regenerate();
  switchTab('qr');
  showWaitingState();
  openSheet('pix');
  startCountdown();
  startAutoConfirm();
}

/** Opens the Pix sheet just to show the person's own receiving key/QR — no amount, no auto-confirm. */
export function previewPixKey() {
  _mode = 'preview';
  _onSuccess = null;
  _amountBRL = 0;

  qs('#pix-sheet-title').textContent = 'Your Pix key';
  qs('#pix-amount-row').hidden = true;
  qs('#pix-change-key-btn').hidden = false;
  qs('#pix-key-edit-form').hidden = true;
  qs('#pix-key-line').hidden = false;

  regenerate();
  switchTab('qr');
  hideStatusBlocks();
  openSheet('pix');
  startCountdown();
  clearTimeout(_autoConfirmTimer);
}

function regenerate() {
  const state = Store.getState();
  const key = state.settings.pixKey?.trim() || 'pagamentos@vouya.com';
  const txid = uid('vy').toUpperCase().replace(/[^A-Z0-9]/g, '');
  _payload = buildPixPayload({ key, name: 'VOUYA VIAGENS', city: 'SAO PAULO', amountBRL: _amountBRL, txid });

  qs('#pix-key-label').textContent = key;
  qs('#pix-code-text').textContent = _payload;
  renderQrCode();
}

function renderQrCode() {
  const holder = qs('#pix-qr-canvas');
  if (!holder) return;
  holder.innerHTML = '';
  if (window.QRCode) {
    // eslint-disable-next-line no-new
    new window.QRCode(holder, {
      text: _payload,
      width: 200,
      height: 200,
      colorDark: '#0F172A',
      colorLight: '#ffffff',
      correctLevel: window.QRCode.CorrectLevel.M,
    });
  }
  holder.classList.remove('pix-qr--in');
  // restart the entrance animation every time a new code is generated
  requestAnimationFrame(() => requestAnimationFrame(() => holder.classList.add('pix-qr--in')));
}

function switchTab(tab) {
  qsa('[data-pix-tab]').forEach(btn => btn.classList.toggle('is-active', btn.dataset.pixTab === tab));
  qs('#pix-panel-qr')?.classList.toggle('is-active', tab === 'qr');
  qs('#pix-panel-code')?.classList.toggle('is-active', tab === 'code');
}

function copyPayload() {
  const btn = qs('#pix-copy-btn');
  const finish = (ok) => {
    if (!btn) return;
    btn.classList.toggle('is-copied', ok);
    btn.querySelector('span').textContent = ok ? 'Código copiado!' : 'Copiar código';
    vibrate(ok ? 10 : 20);
    setTimeout(() => { btn.classList.remove('is-copied'); btn.querySelector('span').textContent = 'Copiar código'; }, 1800);
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(_payload).then(() => finish(true)).catch(() => finish(false));
  } else {
    finish(false);
    showToast("Couldn't copy automatically — select and copy the code manually", { type: 'danger' });
  }
}

function hideStatusBlocks() {
  qs('#pix-waiting-state').hidden = true;
  qs('#pix-success-state').hidden = true;
}

function showWaitingState() {
  qs('#pix-waiting-state').hidden = false;
  qs('#pix-success-state').hidden = true;
  const bar = qs('#pix-progress-bar');
  if (bar) {
    bar.style.transition = 'none';
    bar.style.width = '0%';
    // force reflow so the next transition actually animates from 0
    // eslint-disable-next-line no-unused-expressions
    bar.offsetWidth;
    bar.style.transition = `width ${WAIT_MS}ms linear`;
    requestAnimationFrame(() => { bar.style.width = '100%'; });
  }
}

function startCountdown() {
  clearInterval(_countdownTimer);
  let seconds = COUNTDOWN_START;
  const el = qs('#pix-countdown-value');
  const paint = () => {
    if (!el) return;
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    el.textContent = `${m}:${s}`;
  };
  paint();
  _countdownTimer = setInterval(() => {
    seconds--;
    if (seconds <= 0) {
      clearInterval(_countdownTimer);
      if (el) el.textContent = 'Expired';
      return;
    }
    paint();
  }, 1000);
}

function startAutoConfirm() {
  clearTimeout(_autoConfirmTimer);
  _autoConfirmTimer = setTimeout(confirmPayment, WAIT_MS);
}

function confirmPayment() {
  qs('#pix-waiting-state').hidden = true;
  qs('#pix-success-state').hidden = false;
  const check = qs('#pix-success-check');
  if (check) {
    check.classList.remove('pix-check--in');
    requestAnimationFrame(() => requestAnimationFrame(() => check.classList.add('pix-check--in')));
  }
  vibrate([10, 40, 10]);

  setTimeout(() => {
    closeSheet('pix');
    const cb = _onSuccess;
    _onSuccess = null;
    cb?.();
  }, 1500);
}

function handleCancel() {
  clearTimeout(_autoConfirmTimer);
  clearInterval(_countdownTimer);
  closeSheet('pix');
  _onSuccess = null;
}
