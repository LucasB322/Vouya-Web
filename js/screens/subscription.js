import { Store } from '../store/store.js';
import { Router } from '../router/router.js';
import { updateSettings } from '../store/actions.js';
import { showToast } from '../components/toast.js';
import { qs, qsa, vibrate } from '../utils/dom.js';

export const PLANS = {
  free: {
    name: 'Free', price: 0,
    tagline: 'The essentials to start traveling with more confidence.',
    features: ['Unlimited itineraries & bookings', 'Destination safety scores', 'Community feed', 'SOS button'],
  },
  premium: {
    name: 'Premium', price: 25,
    tagline: 'More protection and control for people who travel often.',
    features: ['Alerta em tempo real', 'Divisor de viagem', 'Download offline', 'Suporte Prioritário', 'Viagem Segura'],
  },
  plus: {
    name: 'Plus Premium', price: 45,
    tagline: 'Everything in Premium, with an even more complete service.',
    features: ['Todas as features Premium', 'Ofertas exclusivas', 'Suporte 24/7'],
  },
};

let _selectedPlan = 'free';

export function initSubscription() {
  Router.register('subscription', {
    onShow: () => {
      _selectedPlan = Store.getState().settings.subscription || 'free';
      renderTabs();
      renderDetail(true);
    },
  });

  qs('#plan-tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-plan]');
    if (!btn || btn.dataset.plan === _selectedPlan) return;
    _selectedPlan = btn.dataset.plan;
    renderTabs();
    renderDetail(false);
    vibrate(10);
  });

  qs('#subscribe-btn')?.addEventListener('click', () => {
    const current = Store.getState().settings.subscription || 'free';
    if (_selectedPlan === current) { Router.back(); return; }

    updateSettings({ subscription: _selectedPlan });
    updatePlanPromo();
    vibrate(15);
    showToast(`Plan changed to ${PLANS[_selectedPlan].name}`);
    Router.back();
  });
}

/** Called from profile.js render() so the promo card always shows the live plan. */
export function updatePlanPromo() {
  const code = Store.getState().settings.subscription || 'free';
  const el = qs('#plan-promo-name');
  if (el) el.textContent = PLANS[code].name;
  const card = qs('#plan-promo-card');
  if (card) card.classList.toggle('plan-promo--paid', code !== 'free');
}

function renderTabs() {
  qsa('#plan-tabs [data-plan]').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.plan === _selectedPlan);
  });
}

function renderDetail(instant) {
  const el = qs('#plan-detail');
  if (!el) return;

  const apply = () => {
    const plan = PLANS[_selectedPlan];
    el.innerHTML = `
      <div class="plan-price">
        <strong>${plan.price === 0 ? 'Free' : `R$ ${plan.price}`}</strong>
        ${plan.price > 0 ? '<span>/month</span>' : ''}
      </div>
      <p class="plan-tagline">${plan.tagline}</p>
      <ul class="plan-features">
        ${plan.features.map(f => `
          <li class="plan-feature">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.12"/><path d="M7.5 12.5l2.8 2.8L16.5 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span>${f}</span>
          </li>`).join('')}
      </ul>`;
    el.classList.remove('plan-detail--in');
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('plan-detail--in')));
    updateSubscribeButton();
  };

  if (instant) {
    apply();
  } else {
    el.classList.remove('plan-detail--in');
    setTimeout(apply, 160);
  }
}

function updateSubscribeButton() {
  const btn = qs('#subscribe-btn');
  if (!btn) return;
  const current = Store.getState().settings.subscription || 'free';
  const plan = PLANS[_selectedPlan];
  const isCurrent = _selectedPlan === current;

  btn.textContent = isCurrent ? 'Current plan' : (plan.price === 0 ? 'Switch to Free' : `Subscribe for R$ ${plan.price}/month`);
  btn.classList.toggle('btn--ghost', isCurrent);
  btn.classList.toggle('btn--primary', !isCurrent);
}
