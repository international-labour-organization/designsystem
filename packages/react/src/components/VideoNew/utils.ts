// Video.js icons, translations, hotkeys and gestures used by VideoNew.
import { registerI18n } from "@videojs/html/i18n";
import { registerIcons } from "@videojs/html/icons";
import {
  type IconNode,
  ClosedCaptions24,
  Fullscreen24,
  Pause24,
  Reduce24,
  SoundOff24,
  SoundOn24,
  TriangleRight24,
} from "@ilo-org/icons";

// Serialise an @ilo-org/icons descriptor to SVG markup.
const toSvg = ({ elem, attrs, content = [] }: IconNode): string => {
  // Drop the fixed width and height so Video.js can control the icon size.
  const { width, height, ...rest } = attrs;

  // Set aria-hidden just like Video.js's default icons
  const attributes = Object.entries(
    elem === "svg" ? { ...rest, "aria-hidden": "true" } : attrs
  )
    .map(([key, value]) => ` ${key}="${value}"`)
    .join("");
  return `<${elem}${attributes}>${content.map(toSvg).join("")}</${elem}>`;
};

export const registerVideoIcons = () => {
  registerIcons("ilo", {
    play: toSvg(TriangleRight24),
    pause: toSvg(Pause24),
    captions: toSvg(ClosedCaptions24),
    "volume-on": toSvg(SoundOn24),
    "volume-off": toSvg(SoundOff24),
    "fullscreen-enter": toSvg(Fullscreen24),
    "fullscreen-exit": toSvg(Reduce24),
  });
};

export const registerVideoI18n = () => {
  // The design labels the "captions off" option in the subtitles menu "None".
  registerI18n("en", { menu: { off: "None" } });
};

export const hotkeys = [
  { keys: "Space", action: "togglePaused" },
  { keys: "k", action: "togglePaused" },
  { keys: "m", action: "toggleMuted" },
  { keys: "ArrowRight", action: "seekStep" },
  { keys: "ArrowLeft", action: "seekStep" },
  { keys: "l", action: "seekStep" },
  { keys: "j", action: "seekStep" },
  { keys: "ArrowUp", action: "volumeStep" },
  { keys: "ArrowDown", action: "volumeStep" },
  { keys: "0-9", action: "seekToPercent" },
  { keys: "Home", action: "seekToPercent", value: "0" },
  { keys: "End", action: "seekToPercent", value: "100" },
  { keys: "f", action: "toggleFullscreen" },
  { keys: "c", action: "toggleSubtitles" },
];

export const gestures = [
  { type: "tap", action: "togglePaused", pointer: "mouse", region: "center" },
  { type: "tap", action: "toggleControls", pointer: "touch" },
  { type: "doubletap", action: "toggleFullscreen", region: "center" },
];
