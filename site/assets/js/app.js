const STORAGE_KEY = 'dalh_progress_v1';
const VALID_STATUSES = ['Not Started', 'In Progress', 'Completed', 'Blocked', 'Revisit Required'];

function defaultProgress() {
  return {
    schemaVersion: 1,
    currentModule: 'MOD-01',
    currentLesson: 'L1.1',
    moduleStatus: {},
    completedLessons: [],
    quizScores: {},
    completedExercises: []
  };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? { ...defaultProgress(), ...parsed } : defaultProgress();
  } catch {
    return defaultProgress();
  }
}

function saveProgress(p) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    return true;
  } catch {
    return false;
  }
}

function getBasePath() {
  return window.location.pathname.includes('/modules/') ? '../' : './';
}

async function loadCurriculum() {
  const res = await fetch(getBasePath() + 'data/curriculum.json');
  if (!res.ok) throw new Error('Failed to load curriculum data');
  return res.json();
}

function statusBadge(status) {
  const s = VALID_STATUSES.includes(status) ? status : 'Not Started';
  const cls = s === 'Completed' ? 'badge-completed' : s === 'In Progress' ? 'badge-in-progress' : '';
  return `<span class="badge ${cls}">${escapeHtml(s)}</span>`;
}

function exportProgress() {
  const blob = new Blob([JSON.stringify(getProgress(), null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'data-analytics-progress.json';
  a.click();
}

function importProgress(fileInput) {
  const file = fileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (typeof data !== 'object' || data === null || Array.isArray(data)) {
        throw new Error('Invalid schema');
      }
      const clean = defaultProgress();
      if (typeof data.currentModule === 'string' && /^MOD-\d{2}$/.test(data.currentModule)) {
        clean.currentModule = data.currentModule;
      }
      if (typeof data.moduleStatus === 'object' && data.moduleStatus !== null) {
        for (const [k, v] of Object.entries(data.moduleStatus)) {
          if (/^MOD-\d{2}$/.test(k) && VALID_STATUSES.includes(v)) {
            clean.moduleStatus[k] = v;
          }
        }
      }
      if (typeof data.quizScores === 'object' && data.quizScores !== null) {
        for (const [k, v] of Object.entries(data.quizScores)) {
          if (/^MOD-\d{2}$/.test(k) && typeof v === 'string') {
            clean.quizScores[k] = v.slice(0, 16);
          }
        }
      }
      saveProgress(clean);
      location.reload();
    } catch {
      alert('Invalid or incompatible progress JSON file.');
    }
  };
  reader.readAsText(file);
}

function resetProgress() {
  if (confirm('Reset all your local learning progress? This cannot be undone.')) {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    location.reload();
  }
}
