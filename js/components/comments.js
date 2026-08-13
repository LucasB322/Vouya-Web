import { Store } from '../store/store.js';
import { addComment } from '../store/actions.js';
import { openSheet, closeSheet } from './sheet.js';
import { qs, escapeHtml, vibrate } from '../utils/dom.js';
import { relativeTime } from '../utils/dates.js';

let _activePostId = null;

export function initComments() {
  qs('#comments-backdrop')?.addEventListener('click', () => closeSheet('comments'));
  qs('#comments-close')?.addEventListener('click', () => closeSheet('comments'));

  qs('#comments-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = qs('#comment-input');
    const text = input.value.trim();
    if (!text || !_activePostId) return;

    addComment(_activePostId, text, Store.getState().profile.name);
    input.value = '';
    vibrate(10);
    renderList();
    bumpFeedCount(_activePostId);
  });
}

export function openComments(postId) {
  _activePostId = postId;
  renderList();
  openSheet('comments');
  setTimeout(() => qs('#comment-input')?.focus(), 350);
}

function renderList() {
  const post = Store.getState().posts.find(p => p.id === _activePostId);
  const list = qs('#comments-list');
  if (!list || !post) return;

  const comments = post.comments || [];
  if (comments.length === 0) {
    list.innerHTML = `<div class="comments-empty">No comments yet — be the first to reply.</div>`;
    return;
  }

  const profileAvatar = Store.getState().profile.avatar || 'https://i.pravatar.cc/200?img=44';
  list.innerHTML = comments.map(c => {
    const avatarSrc = c.authorIsMe ? profileAvatar : `https://i.pravatar.cc/64?img=${c.authorAvatar}`;
    const authorLabel = c.authorIsMe ? Store.getState().profile.name : c.authorName;
    return `
      <div class="comment-row">
        <img class="comment-row__avatar" src="${avatarSrc}" alt="">
        <div class="comment-row__body">
          <strong>${escapeHtml(authorLabel)}</strong>
          <p>${escapeHtml(c.text)}</p>
          <span class="comment-row__time">${relativeTime(c.time)}</span>
        </div>
      </div>`;
  }).join('');
}

function bumpFeedCount(postId) {
  const btn = document.querySelector(`[data-open-comments="${postId}"] span`);
  if (btn) btn.textContent = String(Number(btn.textContent) + 1);
}
