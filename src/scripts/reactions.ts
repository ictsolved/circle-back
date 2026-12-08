import { decoded } from './decode.ts';

function frames(figure: HTMLElement): NodeListOf<HTMLImageElement> {
  return figure.querySelectorAll<HTMLImageElement>('img.frame-react');
}

// Fetched as a file nears the screen: ready for the first press, out of the way of the first load.
const preloader = new IntersectionObserver(
  (entries) => {
    for (const entry of entries.filter((candidate) => candidate.isIntersecting)) {
      preloader.unobserve(entry.target);
      void decoded(frames(entry.target as HTMLElement));
    }
  },
  { rootMargin: '600px' },
);

async function press(button: HTMLButtonElement, figure: HTMLElement, status: HTMLElement) {
  const reacting = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(reacting));
  const ready = !reacting || (await decoded(frames(figure)));
  // A second press may have arrived while the art was loading.
  if (button.getAttribute('aria-pressed') !== String(reacting)) {
    return;
  }
  if (!ready) {
    button.setAttribute('aria-pressed', 'false');
    status.textContent = 'The picture did not load. Try again.';
    return;
  }
  figure.toggleAttribute('data-reacting', reacting);
  status.textContent = reacting ? (button.dataset['react'] ?? '') : '';
}

for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-react]')) {
  const file = button.closest('article');
  const figure = file?.querySelector<HTMLElement>('.figure');
  const status = file?.querySelector<HTMLElement>('[data-reaction-status]');
  if (!(figure && status)) {
    continue;
  }
  button.hidden = false;
  preloader.observe(figure);
  button.addEventListener('click', () => void press(button, figure, status));
}
