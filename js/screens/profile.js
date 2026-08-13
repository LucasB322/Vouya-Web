import { Store } from '../store/store.js';
import { Router } from '../router/router.js';
import { updateSettings, updateProfile, addSafetyActivity } from '../store/actions.js';
import { showToast } from '../components/toast.js';
import { simulateAsync } from '../components/loading.js';
import { openSheet, closeSheet } from '../components/sheet.js';
import { qs, qsa, vibrate } from '../utils/dom.js';
import { setFieldError, clearFieldError } from '../utils/validate.js';
import { getSelectedCurrency } from './currency.js';
import { updatePlanPromo } from './subscription.js';
import { LANGUAGES, getLang, applyTranslations } from '../i18n/i18n.js';

export function initProfile() {
  Router.register('profile', { onShow: () => render(Store.getState()) });

  qs('#dark-mode-toggle').addEventListener('click', () => {
    const s = Store.getState();
    updateSettings({ darkMode: !s.settings.darkMode });
    render(Store.getState());
    showToast(Store.getState().settings.darkMode ? 'Dark mode on' : 'Dark mode off');
  });

  qs('#location-toggle').addEventListener('click', () => {
    const s = Store.getState();
    updateSettings({ locationSharing: !s.settings.locationSharing });
    render(Store.getState());
    const on = Store.getState().settings.locationSharing;
    showToast(on ? 'Location sharing enabled' : 'Location sharing disabled', { type: on ? 'success' : 'danger' });
    if (!on) addSafetyActivity('📍', 'Location sharing turned off');
  });

  qs('#notif-toggle').addEventListener('click', () => {
    const s = Store.getState();
    updateSettings({ pushNotifications: !s.settings.pushNotifications });
    render(Store.getState());
    showToast(Store.getState().settings.pushNotifications ? 'Notifications enabled' : 'Notifications disabled');
  });

  qs('#payment-methods-btn').addEventListener('click', () => {
    Router.go('payment');
  });

  qs('#edit-profile-btn').addEventListener('click', () => {
    const s = Store.getState();
    qs('#profile-name-input').value = s.profile.name;
    qs('#profile-tier-input').value = s.profile.tier;
    qs('#profile-bio-input').value = s.profile.bio || '';
    openSheet('profile');
  });

  initAvatarUpload();
  initLogoutModal();
  initResetModal();
  initProfileForm();
}

function render(state) {
  qs('#profile-name').textContent = state.profile.name;
  qs('#profile-meta').textContent = `Member since ${state.profile.memberSince}`;
  qs('#profile-bio').textContent = state.profile.bio || '';
  qs('#profile-tier-badge').textContent = `${state.profile.tier} tier`;

  const avatarSrc = state.profile.avatar || 'https://i.pravatar.cc/200?img=44';
  qsa('[data-avatar]').forEach(img => { img.src = avatarSrc; });

  const countries = new Set(state.trips.map(t => state.destinations.find(d => d.id === t.destinationId)?.country).filter(Boolean));
  qs('#stat-countries').textContent = countries.size;
  qs('#stat-trips').textContent = state.trips.length;
  qs('#stat-rating').textContent = state.profile.rating.toFixed(1);

  const { darkMode, locationSharing, pushNotifications } = state.settings;
  setToggle('#dark-mode-toggle', darkMode);
  setToggle('#location-toggle', locationSharing);
  setToggle('#notif-toggle', pushNotifications);

  const pm = state.paymentMethods[0];
  qs('#payment-summary').textContent = pm ? `${pm.brand} •••• ${pm.last4}` : 'No card on file';

  const cur = getSelectedCurrency();
  qs('#currency-summary').textContent = `${cur.code} · ${cur.symbol}`;
  const lang = LANGUAGES.find(l => l.code === getLang());
  qs('#language-summary').textContent = lang ? lang.nativeName : 'English';
  updatePlanPromo();

  document.getElementById('app').setAttribute('data-theme', darkMode ? 'dark' : 'light');
}

function initAvatarUpload() {
  const input = qs('#avatar-file-input');
  qs('#avatar-edit-btn').addEventListener('click', () => input.click());

  input.addEventListener('change', async () => {
    const file = input.files?.[0];
    input.value = ''; // allow picking the same file again later
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please choose an image file', { type: 'danger' });
      return;
    }

    try {
      const dataUrl = await resizeImageToDataUrl(file, 400, 0.85);
      Store.setState(s => ({ profile: { ...s.profile, avatar: dataUrl } }));
      qsa('[data-avatar]').forEach(img => { img.src = dataUrl; });
      vibrate(15);
      showToast('Profile photo updated');
    } catch {
      showToast("Couldn't update your photo — try a different image", { type: 'danger' });
    }
  });
}

/** Downscales an image file to a JPEG data URL so it stays small enough for localStorage. */
function resizeImageToDataUrl(file, maxSize = 400, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        let { width, height } = img;
        if (width > height) {
          if (width > maxSize) { height = Math.round(height * (maxSize / width)); width = maxSize; }
        } else if (height > maxSize) {
          width = Math.round(width * (maxSize / height)); height = maxSize;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function setToggle(sel, on) {
  const el = qs(sel);
  el.classList.toggle('is-on', on);
  el.setAttribute('aria-checked', String(on));
}

function initLogoutModal() {
  const modal = qs('#logout-modal');
  qs('#logout-btn').addEventListener('click', () => openModal(modal));
  qs('#logout-cancel').addEventListener('click', () => closeModal(modal));
  qs('#logout-confirm').addEventListener('click', () => {
    closeModal(modal);
    simulateAsync(() => {
      Router.clearHistory();
      Router.go('login', { pushHistory: false });
      qs('#login-pass').value = '';
      showToast('You have been logged out');
    }, 700);
  });
}

function initResetModal() {
  const modal = qs('#reset-modal');
  qs('#reset-data-btn').addEventListener('click', () => openModal(modal));
  qs('#reset-cancel').addEventListener('click', () => closeModal(modal));
  qs('#reset-confirm').addEventListener('click', () => {
    closeModal(modal);
    simulateAsync(() => {
      Store.reset();
      render(Store.getState());
      applyTranslations();
      document.getElementById('app').setAttribute('data-theme', 'light');
      showToast('Demo data has been reset');
    }, 900);
  });

  qs('#modal-backdrop').addEventListener('click', () => {
    closeModal(qs('#logout-modal'));
    closeModal(qs('#reset-modal'));
  });
}

function initProfileForm() {
  qs('#profile-backdrop').addEventListener('click', () => closeSheet('profile'));
  qs('[data-close-sheet="profile"]')?.addEventListener('click', () => closeSheet('profile'));
  qs('#profile-name-input').addEventListener('input', () => clearFieldError('profile-name-input'));

  qs('#profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = qs('#profile-name-input');
    if (!nameInput.value.trim()) { setFieldError('profile-name-input'); vibrate(20); return; }
    clearFieldError('profile-name-input');
    updateProfile(nameInput.value.trim(), qs('#profile-tier-input').value, qs('#profile-bio-input').value.trim());
    render(Store.getState());
    closeSheet('profile');
    showToast('Profile updated');
  });
}

function openModal(el) {
  el.classList.add('is-active');
  qs('#modal-backdrop').classList.add('is-active');
}
function closeModal(el) {
  el.classList.remove('is-active');
  if (!qs('.modal.is-active')) qs('#modal-backdrop').classList.remove('is-active');
}
