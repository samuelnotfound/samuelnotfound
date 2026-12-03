const dialog = document.querySelector('#screening');
const player = document.querySelector('#player');
const title = document.querySelector('#screening-title');
const original = document.querySelector('#original-post');

for (const film of document.querySelectorAll('.film[data-ratio]')) {
  film.addEventListener('click', (event) => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    title.textContent = film.querySelector('h3').textContent;
    original.href = film.href;
    player.style.setProperty('--ratio', film.dataset.ratio);
    dialog.showModal();

    const embed = new URL('https://www.facebook.com/plugins/video.php');
    embed.search = new URLSearchParams({
      href: film.href,
      show_text: 'false',
      autoplay: 'true',
      width: String(Math.max(220, Math.round(Math.min(player.clientWidth, window.innerHeight * .68 * Number(film.dataset.ratio))))),
    });
    const frame = document.createElement('iframe');
    frame.title = title.textContent + ' â€” Facebook video player';
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    frame.src = embed.href;
    player.replaceChildren(frame);
  });
}

dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener('close', () => player.replaceChildren());

const stage = document.querySelector('#stage');
const canvas = document.querySelector('#skeleton');
const message = document.querySelector('#rive-message');
message.textContent = 'Loading animation…';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let animation;
let ready = false;
let visible = false;
let engaged = false;

function updateAnimation() {
  if (!ready) return;
  if (visible && !document.hidden && (!reducedMotion.matches || engaged)) animation.play();
  else animation.pause();
}

function showRiveError() {
  message.hidden = false;
  message.textContent = 'The animation couldnâ€™t load. Refresh the page to try again.';
}

function loadAnimation() {
  const script = document.createElement('script');
  script.src = 'assets/rive-2.57.1/rive.js';
  script.onerror = showRiveError;
  script.onload = () => {
    try {
      rive.RuntimeLoader.setWasmUrl('assets/rive-2.57.1/rive.wasm');
      animation = new rive.Rive({
        src: 'assets/skeleton.riv',
        canvas,
        artboard: 'Artboard',
        stateMachines: 'State Machine 1',
        autoplay: true,
        onLoad: () => {
          animation.resizeDrawingSurfaceToCanvas();
          ready = true;
          message.hidden = true;
          updateAnimation();
          new ResizeObserver(() => animation.resizeDrawingSurfaceToCanvas()).observe(stage);
        },
        onLoadError: showRiveError,
      });
    } catch {
      showRiveError();
    }
  };
  document.head.append(script);
}

const preload = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) {
    preload.disconnect();
    loadAnimation();
  }
}, { rootMargin: '300px' });
preload.observe(stage);

new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updateAnimation();
}).observe(stage);
canvas.addEventListener('pointerdown', () => {
  engaged = true;
  updateAnimation();
});
reducedMotion.addEventListener('change', () => {
  engaged = false;
  updateAnimation();
});
document.addEventListener('visibilitychange', updateAnimation);
