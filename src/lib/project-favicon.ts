import {
  sanitizeFaviconColor,
  type ThemeFaviconOptions,
  type ThemeFaviconPalette,
} from "@vanduo-oss/vd3";

const FALLBACK = {
  outer: "#bbfff8",
  mid: "#56d4ca",
  dark: "#176e69",
  stroke: "#e9fffc",
} as const;

export function buildProjectFaviconSvg(
  outer: string,
  mid: string,
  dark: string,
  stroke: string = FALLBACK.stroke,
): string {
  const safeOuter = sanitizeFaviconColor(outer) || FALLBACK.outer;
  const safeMid = sanitizeFaviconColor(mid) || FALLBACK.mid;
  const safeDark = sanitizeFaviconColor(dark) || FALLBACK.dark;
  const safeStroke = sanitizeFaviconColor(stroke) || FALLBACK.stroke;

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none">',
    `<rect x="10" y="10" width="44" height="44" rx="12" transform="rotate(45 32 32)" fill="${safeOuter}" fill-opacity="0.22" stroke="${safeMid}" stroke-width="2.5"/>`,
    `<rect x="18" y="18" width="28" height="28" rx="8" transform="rotate(45 32 32)" fill="${safeMid}" fill-opacity="0.4" stroke="${safeOuter}" stroke-width="2"/>`,
    `<circle cx="32" cy="32" r="7" fill="${safeDark}" stroke="${safeStroke}" stroke-width="1.8"/>`,
    "</svg>",
  ].join("");
}

export const projectFaviconOptions: ThemeFaviconOptions = {
  renderSvg: (palette: ThemeFaviconPalette) =>
    buildProjectFaviconSvg(
      palette.light,
      palette.mid,
      palette.dark,
      palette.stroke,
    ),
};
