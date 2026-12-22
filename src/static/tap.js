// Próbny Moment: okrąg zaciska się 1,2 s, progi ocen jak w server/src/moment.ts gry.
const DURATION = 1200;
const FROM = 2.7;
const EARLY = 400;
const GIVE_UP = 400;

const box = document.querySelector('.try');
const start = document.getElementById('start');
const tap = document.getElementById('tap');
const ring = document.getElementById('ring');
const result = document.getElementById('result');
const grades = JSON.parse(box.dataset.grades);

let target = 0;
let frame = 0;

function grade(diff) {
  if (diff < -EARLY) return 'early';
  const off = Math.abs(diff);
  if (off <= 40) return 'perfect';
  if (off <= 100) return 'good';
  return off <= 200 ? 'ok' : 'miss';
}

function finish(diff) {
  cancelAnimationFrame(frame);
  ring.style.visibility = 'hidden';
  tap.disabled = true;
  start.disabled = false;
  const name = grades[grade(diff)];
  result.textContent = diff >= GIVE_UP ? name : `${name} (${box.dataset.off.replace('{ms}', Math.round(Math.abs(diff)))})`;
}

function draw(now) {
  const diff = now - target;
  if (diff >= GIVE_UP) return finish(diff);
  const left = Math.max(0, -diff / DURATION);
  ring.style.transform = `scale(${1 + (FROM - 1) * Math.min(1, left)})`;
  frame = requestAnimationFrame(draw);
}

start.addEventListener('click', () => {
  start.disabled = true;
  tap.disabled = false;
  tap.focus({ preventScroll: true });
  result.textContent = '';
  target = performance.now() + DURATION;
  ring.style.visibility = 'visible';
  frame = requestAnimationFrame(draw);
});

// pointerdown jak w grze: click przychodzi dopiero po puszczeniu palca. Klawiatura wysyła sam click (detail 0).
const hit = (e) => { if (!tap.disabled) finish(e.timeStamp - target); };
tap.addEventListener('pointerdown', hit);
tap.addEventListener('click', (e) => { if (e.detail === 0) hit(e); });
