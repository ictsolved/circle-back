// Swaps a thumbnail for YouTube's player on click, so nothing loads from YouTube before that.
const loadLimitMs = 12_000;

function message(link: HTMLAnchorElement): HTMLElement {
  const box = document.createElement('p');
  box.className = 'flex flex-col items-center justify-center gap-4 p-6 text-center';
  box.setAttribute('role', 'alert');
  box.textContent = 'The player did not load.';
  const fallback = document.createElement('a');
  fallback.href = link.href;
  fallback.className = 'quiet-link font-bold';
  fallback.textContent = 'Watch on YouTube';
  box.append(fallback);
  return box;
}

function loadingIndicator(): HTMLElement {
  const box = document.createElement('div');
  box.className = 'flex items-center justify-center bg-player/60';
  box.setAttribute('role', 'status');
  box.innerHTML = '<span class="spinner"></span><span class="sr-only">Loading the video</span>';
  return box;
}

function play(link: HTMLAnchorElement, holder: HTMLElement): void {
  if (!navigator.onLine) {
    holder.replaceChildren(message(link));
    return;
  }
  const loading = loadingIndicator();
  const frame = document.createElement('iframe');
  frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset['video']}?autoplay=1&playsinline=1&rel=0`;
  frame.title = link.dataset['title'] ?? 'Video';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  // YouTube refuses to play in a frame that sends no referrer.
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.style.opacity = '0';
  const timer = window.setTimeout(() => holder.replaceChildren(message(link)), loadLimitMs);
  frame.addEventListener('load', () => {
    window.clearTimeout(timer);
    frame.style.opacity = '';
    link.remove();
    loading.remove();
    frame.focus();
  });
  // The thumbnail stays behind the spinner until the player is ready, so nothing flashes.
  link.inert = true;
  link.querySelector('span')?.remove();
  holder.append(loading, frame);
}

for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-video]')) {
  link.addEventListener('click', (event) => {
    const holder = link.parentElement;
    const opensElsewhere = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
    if (holder === null || opensElsewhere) {
      return;
    }
    event.preventDefault();
    play(link, holder);
  });
}
