import { escapeHtml } from '../utils/dom.js';
import { relativeTime } from '../utils/dates.js';

export function postCardHtml(post, destinations, profileName, profileAvatar) {
  const dest = destinations.find(d => d.id === post.destinationId);
  const destLabel = dest ? `${dest.name}, ${dest.country}` : 'Somewhere wonderful';
  const starsHtml = post.type === 'review'
    ? `<div class="post-card__stars">${'★'.repeat(post.stars)}${'☆'.repeat(5 - post.stars)}</div>` : '';
  const imgHtml = post.img ? `<div class="post-card__img" style="background-image:url('${post.img}')"></div>` : '';
  const avatarSrc = post.authorIsMe
    ? (profileAvatar || 'https://i.pravatar.cc/200?img=44')
    : `https://i.pravatar.cc/64?img=${post.authorAvatar}`;
  const commentCount = post.comments?.length || 0;
  const profileKey = post.authorIsMe ? 'me' : encodeURIComponent(post.authorName);

  return `
    <article class="post-card">
      <div class="post-card__head">
        <button class="post-card__head-link" data-view-profile="${profileKey}">
          <img class="avatar avatar--sm" src="${avatarSrc}" alt="">
          <div class="post-card__head-body">
            <strong>${escapeHtml(post.authorIsMe ? profileName : post.authorName)}</strong>
            <span class="post-card__head-meta">📍 ${escapeHtml(destLabel)} · ${relativeTime(post.time)}</span>
          </div>
        </button>
        <span class="post-card__type-badge post-card__type-badge--${post.type}">${post.type === 'review' ? 'Review' : 'Moment'}</span>
        ${post.authorIsMe ? `
        <button class="post-card__delete" data-delete-post="${post.id}" aria-label="Delete post">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m2 0v13a1 1 0 01-1 1H8a1 1 0 01-1-1V7h10z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>` : ''}
      </div>
      ${starsHtml}
      <p class="post-card__text">${escapeHtml(post.text)}</p>
      ${imgHtml}
      <div class="post-card__footer">
        <button class="post-card__action${post.likedByMe ? ' is-liked' : ''}" data-like-post="${post.id}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="${post.likedByMe ? 'currentColor' : 'none'}"><path d="M12 21s-7.5-4.7-10-9.3C.5 8.4 2.4 5 6 5c2 0 3.4 1 4 2.3C10.6 6 12 5 14 5c3.6 0 5.5 3.4 4 6.7C19.5 16.3 12 21 12 21z" stroke="currentColor" stroke-width="1.8"/></svg>
          <span>${post.likes}</span>
        </button>
        <button class="post-card__action" data-open-comments="${post.id}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 11.5a8.4 8.4 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.4 8.4 0 01-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.4 8.4 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span>${commentCount}</span>
        </button>
        <button class="post-card__action" data-open-detail="${post.destinationId}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.8"/><path d="M21 21l-4.3-4.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          <span>View destination</span>
        </button>
      </div>
    </article>`;
}
