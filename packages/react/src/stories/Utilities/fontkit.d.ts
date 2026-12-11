/**
 * Minimal typings for the parts of fontkit that the Logo Generator uses.
 * fontkit doesn't ship its own types and `@types/fontkit` doesn't cover the
 * `fontkit/core` and `fontkit/formats/*` entry points.
 */
declare module "fontkit/core" {
  export interface Path {
    scale(scaleX: number, scaleY?: number): Path;
    translate(x: number, y: number): Path;
    toSVG(): string;
  }

  export interface Glyph {
    path: Path;
  }

  export interface GlyphPosition {
    xAdvance: number;
    yAdvance: number;
    xOffset: number;
    yOffset: number;
  }

  export interface GlyphRun {
    glyphs: Glyph[];
    positions: GlyphPosition[];
    advanceWidth: number;
  }

  export interface Font {
    unitsPerEm: number;
    /** The axes of a variable font, by tag. Empty for a static font. */
    variationAxes: Record<string, unknown>;
    getVariation(settings: Record<string, number>): Font;
    hasGlyphForCodePoint(codePoint: number): boolean;
    layout(
      text: string,
      features?: string[] | Record<string, boolean>,
      script?: string,
      language?: string,
      direction?: "ltr" | "rtl"
    ): GlyphRun;
  }

  export function registerFormat(format: unknown): void;
  export function registerShaper(shaper: unknown): void;
  export function create(buffer: Uint8Array): Font;
}

declare module "fontkit/formats/WOFF2Font" {
  export const WOFF2Font: unknown;
}

declare module "fontkit/shapers/ArabicShaper" {
  export const ArabicShaper: unknown;
}
