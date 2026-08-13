import { Router } from '../router/router.js';
import { Store } from '../store/store.js';
import { showToast } from '../components/toast.js';
import { qs, vibrate } from '../utils/dom.js';

/* Seed prices in the app are USD. Rates below convert 1 USD -> currency. */
export const CURRENCIES = [
  { code: 'USD', name: 'US Dollar',         flag: '🇺🇸', symbol: '$',  rate: 1 },
  { code: 'BRL', name: 'Brazilian Real',    flag: '🇧🇷', symbol: 'R$', rate: 5.4 },
  { code: 'EUR', name: 'Euro',              flag: '🇪🇺', symbol: '€',  rate: 0.92 },
  { code: 'GBP', name: 'British Pound',     flag: '🇬🇧', symbol: '£',  rate: 0.79 },
  { code: 'JPY', name: 'Japanese Yen',      flag: '🇯🇵', symbol: '¥',  rate: 149 },
  { code: 'ARS', name: 'Argentine Peso',    flag: '🇦🇷', symbol: '$',  rate: 1050 },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺', symbol: 'A$', rate: 1.52 },
  { code: 'CAD', name: 'Canadian Dollar',   flag: '🇨🇦', symbol: 'C$', rate: 1.37 },
  { code: 'CHF', name: 'Swiss Franc',       flag: '🇨🇭', symbol: 'Fr', rate: 0.88 },
  { code: 'MXN', name: 'Mexican Peso',      flag: '🇲🇽', symbol: '$',  rate: 18.5 },
];

let _selected = null;

export function initCurrency() {
  Router.register('currency', { onShow: () => renderCurrencies() });

  qs('#save-currency-btn')?.addEventListener('click', () => {
    const code = _selected || getSelectedCurrency().code;
    Store.setState(s => ({ settings: { ...s.settings, currency: code } }));
    const cur = getSelectedCurrency();
    vibrate(15);
    showToast(`Currency set to ${cur.name} (${cur.symbol})`);
    Router.back();
  });
}

function renderCurrencies() {
  const list = qs('#currency-list');
  if (!list) return;

  _selected = getSelectedCurrency().code;

  list.innerHTML = CURRENCIES.map(c => `
    <button class="picker-row${c.code === _selected ? ' is-selected' : ''}" data-code="${c.code}">
      <span class="picker-row__flag">${c.flag}</span>
      <span class="picker-row__body">
        <strong>${c.name}</strong>
        <span>${c.code} · ${c.symbol}</span>
      </span>
      <span class="picker-row__check">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
    </button>`).join('');

  list.querySelectorAll('[data-code]').forEach(btn => {
    btn.addEventListener('click', () => {
      _selected = btn.dataset.code;
      list.querySelectorAll('.picker-row').forEach(r =>
        r.classList.toggle('is-selected', r.dataset.code === _selected)
      );
      vibrate(10);
    });
  });
}

export function getSelectedCurrency() {
  const code = Store.getState()?.settings?.currency || 'USD';
  return CURRENCIES.find(c => c.code === code) || CURRENCIES[0];
}

/** Converts a USD amount (as stored in seed data) into the selected currency and formats it. */
export function formatPrice(usdAmount) {
  const cur = getSelectedCurrency();
  const converted = Math.round(usdAmount * cur.rate);
  return `${cur.symbol}${converted.toLocaleString()}`;
}
