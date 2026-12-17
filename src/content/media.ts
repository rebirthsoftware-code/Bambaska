/**
 * Turns whatever the editor pasted into a link the site may show: a path on
 * the site itself, or a file in the site's own Git repository served through
 * the CDN. GitHub page and raw links are converted; anything else is refused.
 */
export function toMediaLink(input: string, repo: string): string | null {
  const url = input.trim();
  if (!url || url.length > 400) return null;
  if (url.startsWith("/") && !url.startsWith("//")) return url;

  const cdn = `https://cdn.jsdelivr.net/gh/${repo}@`;
  if (url.toLowerCase().startsWith(cdn.toLowerCase()))
    return cdn + url.slice(cdn.length);

  const escaped = repo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const page = url.match(
    new RegExp(
      `^https://github\\.com/${escaped}/(?:blob|raw)/([^/?#]+)/([^?#]+)`,
      "i",
    ),
  );
  if (page) return `${cdn}${page[1]}/${page[2]}`;
  const raw = url.match(
    new RegExp(
      `^https://raw\\.githubusercontent\\.com/${escaped}/(?:refs/heads/)?([^/?#]+)/([^?#]+)`,
      "i",
    ),
  );
  if (raw) return `${cdn}${raw[1]}/${raw[2]}`;
  return null;
}

export const isVideoLink = (url: string) => /\.(mp4|webm)(\?|$)/i.test(url);
