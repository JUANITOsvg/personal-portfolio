// Turn a Loom / YouTube / Vimeo share link into an embeddable player URL.
export function toEmbedUrl(url: string): string {
  const u = new URL(url);
  const host = u.hostname.replace(/^www\./, '');

  if (host.endsWith('loom.com')) {
    return `https://www.loom.com/embed/${u.pathname.split('/').filter(Boolean).pop()}`;
  }
  if (host === 'youtu.be') {
    return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}`;
  }
  if (host.endsWith('youtube.com')) {
    const id = u.searchParams.get('v') ?? u.pathname.split('/').filter(Boolean).pop();
    return `https://www.youtube-nocookie.com/embed/${id}`;
  }
  if (host === 'vimeo.com') {
    return `https://player.vimeo.com/video/${u.pathname.split('/').filter(Boolean).pop()}`;
  }
  return url; // already an embed URL or another provider
}
