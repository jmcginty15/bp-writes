import type { CSSProperties } from "react";
import dreamCover from "../assets/dream-house.jpg";
import esmeraldaCover from "../assets/my-sweet-esmeralda.jpg";

/**
 * Novels for the home list and `/books/:id` pages. To add a title: import its
 * cover, append to `novels` with `synopsis` paragraphs and a `pageTheme`
 * that matches the cover (see existing entries).
 */

/**
 * Per-book page palette — tuned to each cover. Adjust hex values when art
 * changes; keys mirror `src/theme.css` so the rest of the UI picks them up.
 */
export type NovelPageTheme = {
  colorScheme: "light" | "dark";
  bg: string;
  bgSubtle: string;
  surface: string;
  surfaceRaised: string;
  text: string;
  textMuted: string;
  border: string;
  borderBright: string;
  accent: string;
  accentHover: string;
  wine: string;
  wineSoft: string;
};

export type Novel = {
  id: string;
  title: string;
  subtitle?: string;
  year?: number;
  purchaseUrl: string;
  coverImage: string;
  synopsis: readonly string[];
  pageTheme: NovelPageTheme;
};

export const novels: Novel[] = [
  {
    id: "my-sweet-esmeralda",
    title: "My Sweet Esmeralda",
    subtitle: "A Novel of Revenge",
    purchaseUrl:
      "https://www.amazon.com/My-Sweet-Esmeralda-Novel-Revenge-ebook/dp/B0GHN9G8B2",
    coverImage: esmeraldaCover,
    synopsis: [
      "HOW FAR WOULD YOU GO IF YOU LOST EVERYTHING?",
      "Dan Wellens is seventy-two, widowed, and slowly drowning in loneliness.",
      "When he hires Esmeralda, a call girl, it’s just for company. Just talk.",
      "They grow close, a fast and deep friendship. Love, even.",
      "Then she turns up dead — the victim of a gangland mess she couldn’t escape. The police call it collateral damage. Dan calls it personal.",
      "With nothing left to lose and no one left to disappoint, Dan vows to hunt the men responsible.",
      "As bodies start to fall and the line between right and wrong begins to blur, Dan will have to decide how far he’s willing to go—and whether revenge and justice are ever the same thing.",
      "Because when an ordinary man snaps, the fallout is anything but ordinary.",
    ],
    pageTheme: {
      colorScheme: "light",
      bg: "#f2f2f0",
      bgSubtle: "#e8e8e5",
      surface: "#ffffff",
      surfaceRaised: "#fafafa",
      text: "#0a0a0a",
      textMuted: "#3a3a3a",
      border: "rgba(10, 10, 10, 0.08)",
      borderBright: "rgba(10, 10, 10, 0.14)",
      accent: "#a51c1c",
      accentHover: "#c42828",
      wine: "#a51c1c",
      wineSoft: "rgba(165, 28, 28, 0.12)",
    },
  },
  {
    id: "dream-house",
    title: "Dream House",
    subtitle: "Enjoy Your Stay",
    purchaseUrl:
      "https://www.amazon.com/Dream-House-Brady-Putzke-ebook/dp/B0BT6X7YW4",
    coverImage: dreamCover,
    synopsis: [
      "Sometimes dreams really do come true…",
      "But at what cost?",
      "Has-been rockstar David Garrett and his girlfriend arrive for a quiet vacation at an unassuming country bed and breakfast. But after a midnight chat with the inn’s unsettling proprietor, David wakes to find himself living out his wildest fantasies with the other guests inexplicably along for the ride. As the group attempts to unravel the mystery of their new reality, things turn ever darker, as a web of lust, violence, and suspense is woven around the four guests.",
      "Can they break free of the web before the Dream House Inn takes everything from them?",
    ],
    pageTheme: {
      colorScheme: "dark",
      bg: "#1a0e10",
      bgSubtle: "#12090a",
      surface: "#261418",
      surfaceRaised: "#321a1e",
      text: "#f4e8dc",
      textMuted: "#b89a91",
      border: "rgba(244, 232, 220, 0.1)",
      borderBright: "rgba(244, 232, 220, 0.18)",
      accent: "#e8b84a",
      accentHover: "#f0c96a",
      wine: "#c43c3c",
      wineSoft: "rgba(196, 60, 60, 0.22)",
    },
  },
];

export function getNovelById(id: string | undefined): Novel | undefined {
  if (!id) return undefined;
  return novels.find((n) => n.id === id);
}

export function novelThemeStyle(theme: NovelPageTheme): CSSProperties {
  return {
    colorScheme: theme.colorScheme,
    "--color-bg": theme.bg,
    "--color-bg-subtle": theme.bgSubtle,
    "--color-surface": theme.surface,
    "--color-surface-raised": theme.surfaceRaised,
    "--color-text": theme.text,
    "--color-text-muted": theme.textMuted,
    "--color-border": theme.border,
    "--color-border-bright": theme.borderBright,
    "--color-accent": theme.accent,
    "--color-accent-hover": theme.accentHover,
    "--color-wine": theme.wine,
    "--color-wine-soft": theme.wineSoft,
  } as CSSProperties;
}
