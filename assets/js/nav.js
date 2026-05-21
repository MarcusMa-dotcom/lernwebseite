// ============================================================
//  Navigation & UI helpers
// ============================================================

// ── Sichere localStorage-Wrapper ────────────────────────────
function safeGetLS(key, fallback) {
  try {
    const val = JSON.parse(localStorage.getItem(key));
    return val !== null ? val : fallback;
  } catch (_) {
    return fallback;
  }
}

function safePutLS(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
}

// Whitelist erlaubter Kapitel-IDs (verhindert beliebige Werte im Storage)
const VALID_CHAPTER_IDS = ['mpeg-ts', 'cdn', 'http', 'srt', 'smpte', 'sng', 'komp', 'glas'];

document.addEventListener('DOMContentLoaded', () => {

  // Mobile sidebar toggle
  const menuBtn = document.querySelector('.topbar-menu-btn');
  const sidebar  = document.querySelector('.sidebar');
  const overlay  = document.querySelector('.sidebar-overlay');

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('visible');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('visible');
    });
  }

  // Mark active nav link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && (href === currentPath || href.endsWith(currentPath))) {
      link.classList.add('active');
    }
  });

  // Progress tracking
  updateProgressDisplay();
});

// ── Progress tracking ────────────────────────────────────────

function markChapterVisited(chapterId) {
  if (!VALID_CHAPTER_IDS.includes(chapterId)) return; // Whitelist-Prüfung
  const visited = safeGetLS('visited', []);
  if (!Array.isArray(visited)) return;
  if (!visited.includes(chapterId)) {
    visited.push(chapterId);
    safePutLS('visited', visited);
  }
  updateProgressDisplay();
}

function getVisitedChapters() {
  const v = safeGetLS('visited', []);
  return Array.isArray(v) ? v : [];
}

function updateProgressDisplay() {
  const visited = getVisitedChapters();
  const total   = 8;
  const pill = document.querySelector('.progress-pill');
  if (pill) pill.textContent = `${visited.length}/${total} Kapitel`;
  document.querySelectorAll('[data-chapter-id]').forEach(el => {
    const id = el.getAttribute('data-chapter-id');
    if (VALID_CHAPTER_IDS.includes(id) && visited.includes(id)) {
      el.classList.add('visited');
    }
  });
}

// Auto-mark current chapter as visited
const chapterMeta = document.querySelector('meta[name="chapter-id"]');
if (chapterMeta) {
  markChapterVisited(chapterMeta.getAttribute('content'));
}
