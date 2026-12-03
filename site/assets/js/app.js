const STORAGE_KEY = 'dalh_progress_v1';

function defaultProgress() {
  return {
    currentModule: 'MOD-01',
    currentLesson: 'L1.1',
    moduleStatus: {},
    completedLessons: [],
    quizScores: {},
    completedExercises: []
  };
}

function getProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultProgress(), ...JSON.parse(raw) } : defaultProgress();
  } catch {
    return defaultProgress();
  }
}

function saveProgress(p) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

function getBasePath() {
  return window.location.pathname.includes('/modules/') ? '../' : './';
}

async function loadCurriculum() {
  const res = await fetch(getBasePath() + 'data/curriculum.json');
  return res.json();
}

function statusBadge(status) {
  const s = status || 'Not Started';
  const cls = s === 'Completed' ? 'badge-completed' : s === 'In Progress' ? 'badge-in-progress' : '';
  return `<span class="badge ${cls}">${s}</span>`;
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
      saveProgress({ ...defaultProgress(), ...data });
      location.reload();
    } catch {
      alert('Invalid progress JSON file.');
    }
  };
  reader.readAsText(file);
}

function resetProgress() {
  if (confirm('Reset all your local learning progress? This cannot be undone.')) {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  }
}
