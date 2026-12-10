export const siteName = 'Circle Back';

export const tagline = "A daily animated office comedy. Let's circle back.";

export const handle = '@circlebackoffice';

export const channelId = 'UCtCKoDUvC06rFjYlw1z2sag';

export const followLinks = [
  { id: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/@circlebackoffice' },
  { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/circlebackoffice/' },
  { id: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/circlebackoffice' },
  { id: 'tiktok', name: 'TikTok', url: 'https://www.tiktok.com/@circlebackoffice' },
] as const;

export type FollowLink = (typeof followLinks)[number];

export const youtubeUrl = followLinks[0].url;

export const pages = [
  { path: '/', name: 'Home' },
  { path: '/episodes/', name: 'Episodes' },
  { path: '/cast/', name: 'Cast' },
  { path: '/about/', name: 'About' },
  { path: '/privacy/', name: 'Privacy' },
  { path: '/terms/', name: 'Terms' },
] as const;

// Kept byte for byte as Cloudflare issues it, so it is emitted as raw HTML.
export const analyticsSnippet = `<!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "54632047ba8e4472b04221365c027b4f"}'></script><!-- End Cloudflare Web Analytics -->`;
