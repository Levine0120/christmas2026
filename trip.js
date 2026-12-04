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
const bar = document.querySelector('progress');
function syncBar() {
  bar.value = stops.filter(stop => stop.checked).length;
}
syncBar();
for (const stop of stops) stop.addEventListener('change', syncBar);
document.querySelector('#reset').addEventListener('click', () => {
  if (!stops.some(stop => stop.checked) || !confirm('重置这条路线的全部打卡记录？')) return;
  for (const stop of stops) stop.checked = false;
  updateProgress();
  syncBar();
  try { localStorage.removeItem(key); } catch {}
});
document.querySelector('#copy').addEventListener('click', async event => {
  const button = event.currentTarget;
  const prompt = document.querySelector('#prompt');
  try {
    await navigator.clipboard.writeText(prompt.textContent);
    button.textContent = '已复制';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(prompt);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    button.textContent = '已选中，请复制';
  }
});
