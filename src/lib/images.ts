const GOOGLE_HOST = "lh3.googleusercontent.com";

export function normalizeImageUrl(value: string): string {
  const v = value.trim();
  if (!v) return "";

  const drive =
    v.match(/drive\.google\.com\/file\/d\/([\w-]+)/) ??
    v.match(/drive\.google\.com\/(?:open|uc)\?(?:.*&)?id=([\w-]+)/);

  if (drive) return `https://${GOOGLE_HOST}/d/${drive[1]}`;

  return v; // already a full URL or a local path like /images/cake.jpg
}

export function responsiveImage(
  url: string,
  widths: number[] = [400, 800, 1200],
): { src: string; srcset?: string } {
  try {
    if (new URL(url).hostname === GOOGLE_HOST) {
      const base = url.replace(/=w\d+.*$/, "");
      return {
        src: `${base}=w800`,
        srcset: widths.map((w) => `${base}=w${w} ${w}w`).join(", "),
      };
    }
  } catch {
    // relative path, not a full URL: use as is
  }
  return { src: url };
}