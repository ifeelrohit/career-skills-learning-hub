const STORAGE_KEY = 'cslh_progress_v1';
const LEGACY_KEY = 'dalh_progress_v1';
const VALID_STATUSES = ['Not Started', 'In Progress', 'Completed', 'Blocked', 'Revisit Required'];
const VALID_ACADEMIES = ['da', 'va', 'aiml', 'cyber'];

function defaultAcademyProgress(firstMod) {
  return { currentModule: firstMod, moduleStatus: {}, completedLessons: [], quizScores: {}, completedExercises: [] };
}

function defaultProgress() {
  return {
    schemaVersion: 2,
    activeAcademy: 'da',
    academies: {
      da: defaultAcademyProgress('MOD-01'),
      va: defaultAcademyProgress('VA-01'),
      aiml: defaultAcademyProgress('AI-01'),
      cyber: defaultAcademyProgress('CY-01')
    }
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
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const base = defaultProgress();
        if (VALID_ACADEMIES.includes(parsed.activeAcademy)) base.activeAcademy = parsed.activeAcademy;
        for (const a of VALID_ACADEMIES) {
          if (parsed.academies && parsed.academies[a]) {
            base.academies[a] = { ...base.academies[a], ...parsed.academies[a] };
          }
        }
        return base;
      }
    }
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      const leg = JSON.parse(legacy);
      const migrated = defaultProgress();
      if (leg && typeof leg === 'object') {
        migrated.academies.da = { ...migrated.academies.da, ...leg };
        saveProgress(migrated);
        return migrated;
      }
    }
    return defaultProgress();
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

function getAcademyParam() {
  const params = new URLSearchParams(window.location.search);
  const a = params.get('academy');
  return VALID_ACADEMIES.includes(a) ? a : 'da';
}

async function loadAcademies() {
  const res = await fetch(getBasePath() + 'data/academies.json');
  if (!res.ok) throw new Error('Failed to load academies');
  return res.json();
}

async function loadAcademyData(academyId) {
  const fileMap = { da: 'curriculum.json', va: 'va-curriculum.json', aiml: 'aiml-curriculum.json', cyber: 'cyber-curriculum.json' };
  const fname = fileMap[academyId] || 'curriculum.json';
  const res = await fetch(getBasePath() + 'data/' + fname);
  if (!res.ok) throw new Error('Failed to load academy data');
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
  a.download = 'career-learning-hub-progress.json';
  a.click();
}

function importProgress(fileInput) {
  const file = fileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (typeof data !== 'object' || data === null || Array.isArray(data)) throw new Error('Invalid');
      const clean = defaultProgress();
      if (data.academies && typeof data.academies === 'object') {
        for (const a of VALID_ACADEMIES) {
          if (data.academies[a] && typeof data.academies[a] === 'object') {
            if (typeof data.academies[a].currentModule === 'string') clean.academies[a].currentModule = data.academies[a].currentModule.slice(0, 12);
            if (data.academies[a].moduleStatus && typeof data.academies[a].moduleStatus === 'object') {
              for (const [k, v] of Object.entries(data.academies[a].moduleStatus)) {
                if (VALID_STATUSES.includes(v)) clean.academies[a].moduleStatus[k.slice(0, 12)] = v;
              }
            }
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
  if (confirm('Reset all local learning progress across all 4 academies? This cannot be undone.')) {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    location.reload();
  }
}
