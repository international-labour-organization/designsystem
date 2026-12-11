/**
 * Builds a standalone vector SVG (and a PNG rasterised from it) of the logo
 * shown in the Logo Generator preview.
 *
 * The export is assembled from real vector parts instead of a snapshot of the
 * preview's HTML: the official logo paths, a rectangle for the separator and
 * the subbrand text converted to outlines. That keeps the file small, makes it
 * render the same everywhere and lets it open in vector tools, none of which
 * is true of HTML wrapped in an SVG `<foreignObject>`.
 *
 * Sizes and positions are measured from the rendered preview, so the export
 * matches what's on screen, including the fitted font size and line breaks
 * that the Logo component works out.
 */
import type { Font } from "fontkit/core";

// Width of the separator rule relative to the height of the logo image.
// Mirrors the border width in _logo.scss. It isn't read from the preview
// because browsers snap border widths to whole device pixels.
const SEPARATOR_WIDTH_RATIO = 0.033;

const SVG_NS = "http://www.w3.org/2000/svg";

export interface LogoExportOptions {
  /** Paint the whole logo in this color instead of its own colors */
  color?: string;

  /** Accessible title of the exported image */
  title?: string;
}

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Character {
  text: string;
  box: Box;
  // Combining marks and joiners, which belong with the character before them
  isMark: boolean;
  // Index into the loaded fonts, or -1 if none of them has the glyph
  font: number;
}

type CodePointRange = [first: number, last: number];

/** A font file that the page declares with `@font-face` */
interface FontSource {
  family: string;
  url: string;
  style: string;
  weights: [lightest: number, boldest: number];
  // The characters the browser uses this file for. All of them if not set.
  ranges?: CodePointRange[];
}

interface LoadedFont {
  font: Font;
  ranges?: CodePointRange[];
}

type Direction = "ltr" | "rtl";

interface TextRun {
  text: string;
  x: number;
  baseline: number;
  // Unknown for a run of a single character, where it doesn't matter
  direction?: Direction;
  font: number;
}

// Combining marks and joiners
const MARK = /\p{M}|\u200d|\ufe0f/u;

let fontkit: typeof import("fontkit/core") | undefined;
const fontCache = new Map<string, Font>();

const unquote = (value: string) => value.trim().replace(/^["']|["']$/g, "");

const inRanges = (codePoint: number, ranges?: CodePointRange[]) =>
  !ranges ||
  ranges.some(([first, last]) => first <= codePoint && codePoint <= last);

/** Does the browser use this font for the character, and can it draw it? */
const hasGlyph = ({ font, ranges }: LoadedFont, codePoint: number) =>
  inRanges(codePoint, ranges) && font.hasGlyphForCodePoint(codePoint);

/** Parses a `unicode-range` descriptor, like "U+0000-00FF, U+0131, U+4??" */
function parseUnicodeRange(value: string): CodePointRange[] | undefined {
  const ranges = value
    .split(",")
    .map((part) => part.trim().replace(/^u\+/i, ""))
    .filter(Boolean)
    .map((part): CodePointRange => {
      const [first, last = first] = part.split("-");
      return [
        parseInt(first.replace(/\?/g, "0"), 16),
        parseInt(last.replace(/\?/g, "F"), 16),
      ];
    });

  return ranges.length ? ranges : undefined;
}

/** Parses a `font-weight` descriptor, like "700", "bold" or "300 700" */
function parseWeights(value: string): FontSource["weights"] {
  const weights = value
    .split(/\s+/)
    .filter(Boolean)
    .map((weight) =>
      weight === "bold" ? 700 : weight === "normal" ? 400 : parseFloat(weight)
    );
  const [lightest = 400, boldest = lightest] = weights;

  return [lightest, boldest];
}

/**
 * Finds the font files that the page declares with `@font-face`. The fonts
 * package decides which files there are and which characters each one covers
 * (it splits a family into a file per script), so they're read from the
 * stylesheets instead of being repeated here.
 */
function getFontFaces(): FontSource[] {
  const faces: FontSource[] = [];

  const collect = (rules: CSSRuleList, baseUrl: string) => {
    Array.from(rules).forEach((rule) => {
      if (rule instanceof CSSImportRule) {
        collectSheet(rule.styleSheet);
      } else if (rule instanceof CSSFontFaceRule) {
        const descriptor = (name: string) => rule.style.getPropertyValue(name);

        // Only WOFF2 files are read, which every font in the package has
        const source = Array.from(
          descriptor("src").matchAll(
            /url\(\s*(["']?)(.*?)\1\s*\)(?:\s*format\(\s*["']?([\w-]+)["']?\s*\))?/g
          )
        ).find(
          ([, , url, format]) =>
            format === "woff2" || /\.woff2($|[?#])|^data:font\/woff2/.test(url)
        );

        if (source) {
          faces.push({
            family: unquote(descriptor("font-family")).toLowerCase(),
            url: new URL(source[2], baseUrl).href,
            style: descriptor("font-style") || "normal",
            weights: parseWeights(descriptor("font-weight")),
            ranges: parseUnicodeRange(descriptor("unicode-range")),
          });
        }
      } else if ("cssRules" in rule) {
        // Rules that hold other rules, such as @media and @layer
        collect((rule as CSSGroupingRule).cssRules, baseUrl);
      }
    });
  };

  const collectSheet = (sheet: CSSStyleSheet | null) => {
    try {
      if (sheet) {
        collect(sheet.cssRules, sheet.href ?? document.baseURI);
      }
    } catch {
      // The rules of a stylesheet from another origin can't be read
    }
  };

  Array.from(document.styleSheets).forEach(collectSheet);

  return faces;
}

/**
 * Loads and parses the fonts that the browser renders `text` in, most
 * preferred first. Only the leading families of the font stack that we have
 * files for are included: past the first one we can't read, the browser may
 * be using a system font.
 */
async function loadFonts(
  text: string,
  { fontFamily, fontWeight, fontStyle }: CSSStyleDeclaration
): Promise<LoadedFont[]> {
  const weight = parseFloat(fontWeight);
  const codePoints = Array.from(text, (char) => char.codePointAt(0) as number);
  const allFaces = getFontFaces();
  const faces: FontSource[] = [];

  for (const family of fontFamily.split(",")) {
    const name = unquote(family).toLowerCase();
    const familyFaces = allFaces.filter(
      (face) =>
        face.family === name &&
        face.style === fontStyle &&
        face.weights[0] <= weight &&
        weight <= face.weights[1]
    );

    if (!familyFaces.length) {
      break;
    }

    faces.push(
      ...familyFaces
        .filter(({ ranges }) =>
          codePoints.some((codePoint) => inRanges(codePoint, ranges))
        )
        // When files cover the same character, the last one declared wins
        .reverse()
    );
  }

  if (!faces.length) {
    return [];
  }

  // fontkit is only fetched the first time it's needed
  if (!fontkit) {
    const [core, { WOFF2Font }, { ArabicShaper }] = await Promise.all([
      import("fontkit/core"),
      import("fontkit/formats/WOFF2Font"),
      import("fontkit/shapers/ArabicShaper"),
    ]);
    core.registerFormat(WOFF2Font);
    core.registerShaper(ArabicShaper);
    fontkit = core;
  }
  const { create } = fontkit;

  return Promise.all(
    faces.map(async ({ url, ranges }) => {
      const key = `${weight} ${url}`;
      let font = fontCache.get(key);

      if (!font) {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Could not load font ${url}`);
        }
        font = create(new Uint8Array(await response.arrayBuffer()));

        // A variable font holds every weight, pick the one that's rendered
        if ("wght" in font.variationAxes) {
          font = font.getVariation({ wght: weight });
        }
        fontCache.set(key, font);
      }

      return { font, ranges };
    })
  );
}

const round = (value: number) => Math.round(value * 100) / 100;

/** Converts a computed `rgb()` color to hex, which every SVG tool understands */
function toHex(color: string): string {
  const channels = color.match(/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)\s*\)$/);
  if (!channels) {
    return color;
  }
  return `#${channels
    .slice(1)
    .map((channel) => Number(channel).toString(16).padStart(2, "0"))
    .join("")}`;
}

function getViewBox(svg: Element): Box {
  const values = (svg.getAttribute("viewBox") ?? "")
    .split(/[\s,]+/)
    .filter(Boolean)
    .map(Number);

  if (values.length === 4 && values.every(Number.isFinite)) {
    const [x, y, width, height] = values;
    return { x, y, width, height };
  }

  return {
    x: 0,
    y: 0,
    width: parseFloat(svg.getAttribute("width") ?? ""),
    height: parseFloat(svg.getAttribute("height") ?? ""),
  };
}

/** Repaints every filled shape of the logo artwork in a single color */
function recolor(artwork: Element, color: string) {
  artwork.querySelectorAll("style").forEach((style) => {
    style.textContent = (style.textContent ?? "").replace(
      /(fill\s*:\s*)#[0-9a-f]{3,8}/gi,
      `$1${color}`
    );
  });
  artwork.querySelectorAll("[fill]").forEach((element) => {
    if (element.getAttribute("fill") !== "none") {
      element.setAttribute("fill", color);
    }
  });
}

/**
 * Splits the subbrand into runs of text that share a line, a font and a
 * direction, with the position of each run as the browser laid it out.
 */
function getTextRuns(
  textElement: HTMLElement,
  fonts: LoadedFont[],
  toLocal: (rect: DOMRect) => Box
): TextRun[] {
  const fontSize = parseFloat(getComputedStyle(textElement).fontSize);

  // An empty inline-block sits on the baseline, which gives us the baseline
  // of the first line without knowing how the browser reads the font metrics.
  const probe = document.createElement("span");
  probe.style.cssText = "display:inline-block;width:0;height:0";
  textElement.prepend(probe);
  const firstBaseline = toLocal(probe.getBoundingClientRect()).y;
  probe.remove();

  const lines: Character[][] = [];
  const range = document.createRange();
  const walker = document.createTreeWalker(textElement, NodeFilter.SHOW_TEXT);
  let previousFont: number | undefined;

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    let offset = 0;

    // Iterating a string yields whole code points
    for (const text of node.textContent ?? "") {
      range.setStart(node, offset);
      range.setEnd(node, offset + text.length);
      offset += text.length;

      const box = toLocal(range.getBoundingClientRect());
      const isSpace = /\s/.test(text);

      // Whitespace that was collapsed or swallowed by a line break
      if (isSpace && box.width === 0) {
        continue;
      }

      // Marks and joiners stay in the font of the character they belong to
      // if it has them. Everything else uses the first font that covers it.
      const codePoint = text.codePointAt(0) as number;
      const isMark = MARK.test(text);
      const staysInFont =
        isMark &&
        previousFont !== undefined &&
        fonts[previousFont]?.font.hasGlyphForCodePoint(codePoint);
      const font = staysInFont
        ? (previousFont as number)
        : fonts.findIndex((f) => hasGlyph(f, codePoint));
      previousFont = font;

      const line = lines[lines.length - 1];
      const startsNewLine =
        !line ||
        (box.width > 0 && Math.abs(box.y - line[0].box.y) > fontSize / 2);

      if (startsNewLine) {
        lines.push([{ text, box, font, isMark }]);
      } else {
        line.push({ text, box, font, isMark });
      }
    }
  }

  const runs: TextRun[] = [];
  // Characters of a run sit side by side to well within this distance
  const tolerance = fontSize * 0.05;

  lines.forEach((line) => {
    const baseline = firstBaseline + (line[0].box.y - lines[0][0].box.y);
    let run: TextRun | undefined;
    let previous: Box | undefined;

    line.forEach(({ text, box, font, isMark }) => {
      const hasBox = box.width > 0 && !isMark;

      if (run && previous && run.font === font && hasBox) {
        // The side of the previous character that this one sits on tells us
        // which way the text runs. Reading that from the layout, instead of
        // working it out from the characters, keeps mixed left-to-right and
        // right-to-left text in the order the browser shows it. A character
        // that isn't next to the previous one starts a new run.
        const gaps = {
          ltr: Math.abs(box.x - (previous.x + previous.width)),
          rtl: Math.abs(box.x + box.width - previous.x),
        };
        const direction: Direction =
          run.direction ?? (gaps.ltr <= gaps.rtl ? "ltr" : "rtl");

        if (gaps[direction] <= tolerance) {
          run.direction = direction;
        } else {
          run = undefined;
        }
      }

      if (!run || run.font !== font) {
        run = { text: "", x: box.x, baseline, font };
        runs.push(run);
        previous = undefined;
      }

      run.text += text;
      if (hasBox || !previous) {
        run.x = Math.min(run.x, box.x);
        previous = box;
      }
    });
  });

  return runs;
}

/** Converts a run of text to SVG path data */
function outline(run: TextRun, font: Font, fontSize: number) {
  const scale = fontSize / font.unitsPerEm;
  // fontkit returns the glyphs in visual order, left to right
  const { glyphs, positions, advanceWidth } = font.layout(
    run.text,
    undefined,
    undefined,
    undefined,
    run.direction
  );
  let x = run.x;
  let d = "";

  glyphs.forEach((glyph, index) => {
    const position = positions[index];
    d += glyph.path
      // Font units have the y axis pointing up
      .scale(scale, -scale)
      .translate(
        x + position.xOffset * scale,
        run.baseline - position.yOffset * scale
      )
      .toSVG();
    x += position.xAdvance * scale;
  });

  return { d, right: run.x + advanceWidth * scale };
}

/**
 * Builds the SVG markup for the logo rendered inside `figure`, the element
 * that the Logo component renders.
 */
export async function buildLogoSvg(
  figure: HTMLElement,
  { color, title }: LogoExportOptions = {}
): Promise<string> {
  // The preview has to be laid out with its final fonts before it's measured
  await document.fonts.ready;

  const image = figure.querySelector("img");
  if (!image) {
    throw new Error("The logo has no image to export");
  }

  const response = await fetch(image.currentSrc || image.src);
  if (!response.ok) {
    throw new Error("Could not load the logo artwork");
  }
  const artwork = new DOMParser().parseFromString(
    await response.text(),
    "image/svg+xml"
  ).documentElement;
  if (artwork.localName !== "svg") {
    throw new Error("The logo artwork is not an SVG");
  }

  // Bounding rects include zoom and transforms and the export shouldn't, so
  // they're scaled back to the layout size of the figure
  const figureRect = figure.getBoundingClientRect();
  const layoutWidth = parseFloat(getComputedStyle(figure).width);
  const zoom = figureRect.width / layoutWidth;
  const toLocal = (rect: DOMRect): Box => ({
    x: (rect.left - figureRect.left) / zoom,
    y: (rect.top - figureRect.top) / zoom,
    width: rect.width / zoom,
    height: rect.height / zoom,
  });

  let width = layoutWidth;
  const height = figureRect.height / zoom;

  const doc = document.implementation.createDocument(SVG_NS, "svg");
  const svg = doc.documentElement;
  const append = (
    parent: Element,
    name: string,
    attributes: Record<string, string | number> = {}
  ) => {
    const element = doc.createElementNS(SVG_NS, name);
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, String(value));
    });
    return parent.appendChild(element);
  };

  if (title) {
    append(svg, "title").textContent = title;
  }

  // The official artwork, scaled and placed where the image is in the preview
  const imageBox = toLocal(image.getBoundingClientRect());
  const viewBox = getViewBox(artwork);
  const artworkScale = Math.min(
    imageBox.width / viewBox.width,
    imageBox.height / viewBox.height
  );
  const artworkX =
    imageBox.x +
    (imageBox.width - viewBox.width * artworkScale) / 2 -
    viewBox.x * artworkScale;
  const artworkY =
    imageBox.y +
    (imageBox.height - viewBox.height * artworkScale) / 2 -
    viewBox.y * artworkScale;

  if (color) {
    recolor(artwork, color);
  }

  const artworkGroup = append(svg, "g", {
    transform: `translate(${round(artworkX)} ${round(artworkY)}) scale(${
      Math.round(artworkScale * 1e6) / 1e6
    })`,
  });
  Array.from(artwork.childNodes).forEach((node) => {
    const isBlank =
      node.nodeType === Node.TEXT_NODE && !node.textContent?.trim();
    if (!isBlank && node.nodeType !== Node.COMMENT_NODE) {
      artworkGroup.appendChild(doc.importNode(node, true));
    }
  });

  const separator = figure.querySelector<HTMLElement>(
    '[class*="--lock-up--separator"]'
  );
  const textElement = separator?.nextElementSibling as HTMLElement | null;

  if (separator && textElement) {
    const textStyle = getComputedStyle(textElement);
    const fill = color ?? toHex(textStyle.color);
    const fontSize = parseFloat(textStyle.fontSize);

    // The rule is drawn by a pseudo element inside the separator's padding.
    // It's as tall as the separator and starts at the edge of the content
    // box where the text direction starts: the left one, or the right one
    // for right-to-left.
    const separatorBox = toLocal(separator.getBoundingClientRect());
    const separatorStyle = getComputedStyle(separator);
    const ruleWidth = imageBox.height * SEPARATOR_WIDTH_RATIO;
    const ruleX =
      separatorStyle.direction === "rtl"
        ? separatorBox.x +
          separatorBox.width -
          parseFloat(separatorStyle.paddingRight) -
          ruleWidth
        : separatorBox.x + parseFloat(separatorStyle.paddingLeft);

    append(svg, "rect", {
      x: round(ruleX),
      y: round(separatorBox.y),
      width: round(ruleWidth),
      height: round(separatorBox.height),
      fill,
    });

    const fonts = await loadFonts(textElement.textContent ?? "", textStyle);
    let outlines = "";

    getTextRuns(textElement, fonts, toLocal).forEach((run) => {
      if (run.font >= 0) {
        const { d, right } = outline(run, fonts[run.font].font, fontSize);
        outlines += d;
        width = Math.max(width, right);
        return;
      }

      // The browser is showing these characters in a system font, which
      // can't be read to outline them, so they stay as live text.
      const text = append(svg, "text", {
        x: round(run.x),
        y: round(run.baseline),
        "font-family": textStyle.fontFamily,
        "font-weight": textStyle.fontWeight,
        "font-size": round(fontSize),
        fill,
      });
      text.textContent = run.text;
    });

    if (outlines) {
      append(svg, "path", { d: outlines, fill });
    }
  }

  width = round(width);
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(round(height)));
  svg.setAttribute("viewBox", `0 0 ${width} ${round(height)}`);

  return new XMLSerializer().serializeToString(doc);
}

/** Rasterises SVG markup to a PNG, `scale` times its size in pixels */
export async function svgToPng(svg: string, scale = 1): Promise<Blob> {
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));

  try {
    const image = new Image();
    image.src = url;
    await image.decode();

    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(image.naturalWidth * scale);
    canvas.height = Math.ceil(image.naturalHeight * scale);
    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Could not create a canvas to draw the logo");
    }
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) =>
          blob ? resolve(blob) : reject(new Error("Could not encode the PNG")),
        "image/png"
      );
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Saves a file to the user's device */
export function download(file: Blob, filename: string) {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.download = filename;
  link.href = url;
  link.click();
  // Give the browser a moment to start the download before releasing it
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
