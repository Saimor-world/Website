const story = document.querySelector('.context-story');
const stage = story.querySelector('.story-stage');
const lines = [...story.querySelectorAll('.context-lines path')];
const progress = story.querySelector('.progress i');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const compactViewport = matchMedia('(max-height: 760px) and (max-width: 880px)');

const clamp = value => Math.max(0, Math.min(1, value));

function ease(start, end, value) {
  const phase = clamp((value - start) / (end - start));
  return phase * phase * (3 - 2 * phase);
}

let frame = 0;

function renderStory() {
  frame = 0;
  const travel = story.offsetHeight - stage.offsetHeight;
  const position = clamp(-story.getBoundingClientRect().top / Math.max(1, travel));
  const connections = ease(.05, .86, position);
  story.style.setProperty('--p', position);
  story.style.setProperty('--net', connections);
  story.style.setProperty('--copya', 1 - ease(.32, .56, position));
  story.style.setProperty('--copyb', ease(.45, .70, position));
  lines.forEach((line, index) => {
    const length = clamp(connections * 1.34 - index * .045);
    line.style.setProperty('--connection-offset', 1 - length);
  });
  progress.style.width = `${position * 100}%`;
}

function updateStory() {
  if (story.classList.contains('is-scrollytelling') && !frame) {
    frame = requestAnimationFrame(renderStory);
  }
}

function updateMotionPreference() {
  story.classList.toggle('is-scrollytelling', !reducedMotion.matches && !compactViewport.matches);
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  updateStory();
}

addEventListener('scroll', updateStory, { passive: true });
addEventListener('resize', updateStory, { passive: true });
reducedMotion.addEventListener('change', updateMotionPreference);
compactViewport.addEventListener('change', updateMotionPreference);
updateMotionPreference();
