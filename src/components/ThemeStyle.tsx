import type { StoreTheme } from "@/lib/store-types";

type Props = { theme: StoreTheme };

export function ThemeStyle({ theme }: Props) {
  const css = `
    :root {
      --accent: ${theme.accent};
      --accent-secondary: ${theme.accentSecondary};
      --accent-tertiary: ${theme.accentTertiary};
      --bg: ${theme.background};
      --bg-card: ${theme.card};
      --bg-soft: color-mix(in srgb, ${theme.background} 85%, ${theme.wood});
      --text: ${theme.text};
      --text-muted: ${theme.textMuted};
      --wood: ${theme.wood};
      --gradient: linear-gradient(135deg, ${theme.accent} 0%, ${theme.accentSecondary} 50%, ${theme.accentTertiary} 100%);
      --gradient-soft: linear-gradient(160deg, color-mix(in srgb, ${theme.accent} 25%, ${theme.background}) 0%, color-mix(in srgb, ${theme.accentSecondary} 20%, ${theme.background}) 100%);
      --accent-glow: color-mix(in srgb, ${theme.accent} 35%, transparent);
      --border: color-mix(in srgb, ${theme.wood} 45%, ${theme.textMuted} 15%);
    }
  `;
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
