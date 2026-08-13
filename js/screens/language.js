import { Router } from '../router/router.js';
import { Store } from '../store/store.js';
import { showToast } from '../components/toast.js';
import { qs, vibrate } from '../utils/dom.js';
import { LANGUAGES, getLang, applyTranslations } from '../i18n/i18n.js';

let _selected = null;

export function initLanguage() {
  Router.register('language', { onShow: () => renderLanguages() });

  qs('#save-language-btn')?.addEventListener('click', () => {
    const code = _selected || getLang();
    Store.setState(s => ({ settings: { ...s.settings, language: code } }));
    applyTranslations();
    const lang = LANGUAGES.find(l => l.code === code);
    vibrate(15);
    showToast(`Language set to ${lang.nativeName}`);
    Router.back();
  });
}

function renderLanguages() {
  const list = qs('#language-list');
  if (!list) return;

  _selected = getLang();

  list.innerHTML = LANGUAGES.map(l => `
    <button class="picker-row${l.code === _selected ? ' is-selected' : ''}" data-code="${l.code}">
      <span class="picker-row__flag">${l.flag}</span>
      <span class="picker-row__body">
        <strong>${l.nativeName}</strong>
        <span>${l.name}</span>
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
