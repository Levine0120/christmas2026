const stops = [...document.querySelectorAll('[data-stop]')];
const progress = document.querySelector('#progress');
const key = 'christmas2026-checkins';
let saved = [];

try {
  const value = JSON.parse(localStorage.getItem(key) ?? '[]');
  if (Array.isArray(value)) saved = value;
} catch {
  // The checklist still works when browser storage is unavailable.
}

function updateProgress() {
  const checked = stops.filter(stop => stop.checked);
  progress.textContent = `已打卡 ${checked.length} / ${stops.length}`;
  return checked.map(stop => stop.dataset.stop);
}

for (const stop of stops) {
  stop.checked = saved.includes(stop.dataset.stop);
  stop.addEventListener('change', () => {
    const checked = updateProgress();
    try {
      localStorage.setItem(key, JSON.stringify(checked));
    } catch {
      // The visible state remains usable for the current visit.
    }
  });
}

updateProgress();
