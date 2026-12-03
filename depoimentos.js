const track = document.querySelector('.reviews-track');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const canHover = window.matchMedia('(hover: hover)');
const originals = Array.from(track.children);

for (const review of originals) {
  const copy = review.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  copy.tabIndex = -1;
  track.append(copy);
}

const firstCopy = track.children[originals.length];
let lastTime = 0;
let remainder = 0;
let touching = false;

track.addEventListener('pointerdown', () => { touching = true; });
window.addEventListener('pointerup', () => { touching = false; });
window.addEventListener('pointercancel', () => { touching = false; });

function animate(time) {
  const elapsed = Math.min(time - lastTime, 50);
  lastTime = time;
  const bounds = track.getBoundingClientRect();
  const inView = bounds.bottom > 0 && bounds.top < window.innerHeight;

  const interacting = touching || track.matches(':focus-within') || (canHover.matches && track.matches(':hover'));
  if (!motion.matches && inView && !document.hidden && !interacting) {
    const cycle = firstCopy.offsetLeft - originals[0].offsetLeft;
    if (cycle > 0) {
      const distance = remainder + elapsed * 0.045;
      const step = Math.floor(distance);
      remainder = distance - step;
      track.scrollLeft = (track.scrollLeft + step) % cycle;
    }
  }
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
