import { siteConfig } from "../../site.config";

/** Konversi URL YouTube/Twitch ke iframe responsif */
export function youtubeEmbedFromUrl(url: string): string | null {
  const trimmed = url.trim();
  const ytMatch =
    trimmed.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
    ) || trimmed.match(/^([\w-]{11})$/);
  if (ytMatch) {
    const id = ytMatch[1];
    return `<div class="embed-wrap"><iframe src="https://www.youtube.com/embed/${id}" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
  }

  const twitchMatch = trimmed.match(
    /twitch\.tv\/(?:videos\/(\d+)|(\w+))/
  );
  if (twitchMatch) {
    // Twitch embed butuh "parent" = domain produksi
    const parent =
      process.env.NEXT_PUBLIC_SITE_DOMAIN || siteConfig.domain;
    const src = twitchMatch[1]
      ? `https://player.twitch.tv/?video=${twitchMatch[1]}&parent=${parent}`
      : `https://player.twitch.tv/?channel=${twitchMatch[2]}&parent=${parent}`;
    return `<div class="embed-wrap"><iframe src="${src}" title="Twitch stream" allowfullscreen loading="lazy"></iframe></div>`;
  }

  return null;
}

/** Izinkan hanya iframe dari host tepercaya */
export function sanitizeEmbedHtml(html: string): string {
  const trimmed = html.trim();
  if (!trimmed) return "";

  if (!trimmed.includes("<iframe")) {
    const fromUrl = youtubeEmbedFromUrl(trimmed);
    if (fromUrl) return fromUrl;
    return "";
  }

  const allowed =
    /src=["']https:\/\/(?:www\.)?(youtube\.com|youtube-nocookie\.com|player\.twitch\.tv|www\.tiktok\.com)/i;
  if (!allowed.test(trimmed)) return "";

  if (!trimmed.includes('class="embed-wrap"')) {
    return trimmed.replace(
      /<iframe/i,
      '<div class="embed-wrap"><iframe'
    ).replace(/<\/iframe>/i, "</iframe></div>");
  }
  return trimmed;
}

export function parseMarkdownEmbeds(markdown: string): {
  markdown: string;
  inlineEmbeds: string[];
} {
  const inlineEmbeds: string[] = [];
  const cleaned = markdown.replace(
    /\[embed\]\(([^)]+)\)/g,
    (_, url: string) => {
      const embed = youtubeEmbedFromUrl(url.trim());
      if (embed) {
        inlineEmbeds.push(embed);
        return `\n\n<!-- embed-${inlineEmbeds.length} -->\n\n`;
      }
      return "";
    }
  );
  return { markdown: cleaned, inlineEmbeds };
}
