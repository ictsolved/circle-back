import { decoded } from './decode.ts';

// The cast moves briefly on arrival and again on hover, tap or keyboard focus. Every animation is
// finite, so all is at rest within five seconds without a pause control (WCAG 2.2.2).
const waking = new WeakSet<HTMLElement>();

async function wake(target: HTMLElement): Promise<void> {
  if (waking.has(target) || target.hasAttribute('data-alive')) {
    return;
  }
  waking.add(target);
  await decoded(target.querySelectorAll<HTMLImageElement>('img.frame-blink'));
  waking.delete(target);
  target.setAttribute('data-alive', '');
  // Under reduced motion the styles define no animation, so this list is empty.
  const running = target.getAnimations({ subtree: true });
  void Promise.allSettled(running.map((animation) => animation.finished)).then(() => {
    target.removeAttribute('data-alive');
  });
}

for (const target of document.querySelectorAll<HTMLElement>('[data-lively]')) {
  // A tap on a touch screen enters the element too.
  target.addEventListener('pointerenter', () => void wake(target));
  const scope = target.closest<HTMLElement>('[data-lively-scope]') ?? target;
  scope.addEventListener('focusin', () => void wake(target));
  const linkedTo = scope.id !== '' && window.location.hash === `#${scope.id}`;
  if (target.hasAttribute('data-arrives') || linkedTo) {
    void wake(target);
  }
}
