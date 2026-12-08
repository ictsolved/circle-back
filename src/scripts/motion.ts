// Anything that moves on its own for more than five seconds needs a way to stop it (WCAG 2.2.2).
const button = document.querySelector<HTMLButtonElement>('button[data-motion-toggle]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (button && !reducedMotion.matches) {
  const label = button.querySelector('span');
  button.hidden = false;
  button.addEventListener('click', () => {
    const root = document.documentElement;
    const paused = root.dataset['motion'] !== 'paused';
    root.dataset['motion'] = paused ? 'paused' : 'running';
    button.dataset['paused'] = String(paused);
    if (label) {
      label.textContent = paused ? 'Play motion' : 'Pause motion';
    }
  });
}
