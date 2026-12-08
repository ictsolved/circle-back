for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-react]')) {
  const file = button.closest('article');
  const figure = file?.querySelector<HTMLElement>('.figure');
  const status = file?.querySelector<HTMLElement>('[data-reaction-status]');
  if (!(figure && status)) {
    continue;
  }
  button.hidden = false;
  button.addEventListener('click', () => {
    const reacting = !figure.hasAttribute('data-reacting');
    figure.toggleAttribute('data-reacting', reacting);
    button.setAttribute('aria-pressed', String(reacting));
    status.textContent = reacting ? (button.dataset['react'] ?? '') : '';
  });
}
