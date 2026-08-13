import { Store } from '../store/store.js';
import { Router } from '../router/router.js';
import { toggleLikePost } from '../store/actions.js';
import { postCardHtml } from '../components/post-card.js';
import { openComments } from '../components/comments.js';
import { qs } from '../utils/dom.js';

const PLAN_LABEL = { free: 'Free plan', premium: 'Premium plan', plus: 'Plus Premium plan' };

let _authorName = null;

export function initUserProfile() {
  Router.register('user-profile', { onShow: () => render() });
}

/** Opens the public profile for a post author. 'me' routes to the user's own (editable) profile instead. */
export function openUserProfile(key) {
  if (key === 'me') {
    Router.go('profile');
    return;
  }
  _authorName = decodeURIComponent(key);
  render();
  Router.go('user-profile');
}

function render() {
  if (!_authorName) return;
  const state = Store.getState();
  const author = state.authors[_authorName] || { avatar: 1, bio: '', countries: 0, trips: 0, rating: 0, plan: 'free' };
  const posts = state.posts.filter(p => !p.authorIsMe && p.authorName === _authorName).sort((a, b) => b.time - a.time);
  const likeTotal = posts.reduce((sum, p) => sum + p.likes, 0);

  qs('#uprofile-avatar').src = `https://i.pravatar.cc/200?img=${author.avatar}`;
  qs('#uprofile-name').textContent = _authorName;
  qs('#uprofile-bio').textContent = author.bio || 'No bio yet.';
  qs('#uprofile-plan-badge').textContent = PLAN_LABEL[author.plan] || PLAN_LABEL.free;
  qs('#uprofile-plan-badge').classList.toggle('profile__tier-badge--paid', author.plan !== 'free');

  qs('#uprofile-countries').textContent = author.countries;
  qs('#uprofile-trips').textContent = author.trips;
  qs('#uprofile-rating').textContent = author.rating.toFixed(1);
  qs('#uprofile-post-count').textContent = posts.length;
  qs('#uprofile-like-count').textContent = likeTotal;

  const list = qs('#uprofile-posts');
  if (posts.length === 0) {
    list.innerHTML = `<div class="empty-state"><div class="empty-state__icon">📭</div><p class="empty-state__title">No posts yet</p></div>`;
  } else {
    list.innerHTML = posts.map(p => postCardHtml(p, state.destinations, state.profile.name, state.profile.avatar)).join('');
    list.querySelectorAll('[data-like-post]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleLikePost(btn.dataset.likePost);
        render();
      });
    });
    list.querySelectorAll('[data-open-comments]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openComments(btn.dataset.openComments);
      });
    });
  }
}
