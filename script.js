// Client-side demo of summing numbers using Array.prototype.reduce()
const input = document.getElementById('numbers');
const btn = document.getElementById('calc');
const result = document.getElementById('result');
const darkToggle = document.getElementById('darkToggle');
const accentPicker = document.getElementById('accentPicker');

// Persisted prefs
function applyDark(on) {
  if (on) document.body.classList.add('dark'); else document.body.classList.remove('dark');
  if (darkToggle) darkToggle.textContent = on ? '☀️' : '🌙';
  try { localStorage.setItem('sum_demo_dark', on ? '1' : '0'); } catch (e) {}
}

function applyAccent(color) {
  if (!color) return;
  document.documentElement.style.setProperty('--accent', color);
  try { localStorage.setItem('sum_demo_accent', color); } catch (e) {}
  if (accentPicker) accentPicker.value = color;
}

// initialize preferences
try {
  const savedDark = localStorage.getItem('sum_demo_dark');
  if (savedDark === '1') applyDark(true);
  const savedAccent = localStorage.getItem('sum_demo_accent');
  if (savedAccent) applyAccent(savedAccent);
  else {
    const cur = getComputedStyle(document.documentElement).getPropertyValue('--accent') || '#2563eb';
    applyAccent(cur.trim());
  }
} catch (e) {}

if (darkToggle) darkToggle.addEventListener('click', () => applyDark(!document.body.classList.contains('dark')));
if (accentPicker) accentPicker.addEventListener('input', (e) => applyAccent(e.target.value));

btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) { result.textContent = 'Please enter one or more numbers.'; return; }
  const parts = text.split(',').map(s => s.trim());
  const nums = parts.map(s => Number(s)).filter(n => !Number.isNaN(n));
  if (nums.length === 0) { result.textContent = 'No valid numbers found.'; return; }
  const sum = nums.reduce((acc, cur) => acc + cur, 0);
  result.textContent = `Numbers: ${nums.join(', ')} — Sum: ${sum}`;
});
