// Registers the Video.js custom elements, icons and translations used by VideoNew.
import "@videojs/html/video/player";
import "@videojs/html/media/youtube-video";
import "@videojs/html/ui/container";
import "@videojs/html/ui/poster";
import "@videojs/html/ui/error-dialog";
import "@videojs/html/ui/dialog-backdrop";
import "@videojs/html/ui/dialog-popup";
import "@videojs/html/ui/dialog-title";
import "@videojs/html/ui/dialog-description";
import "@videojs/html/ui/dialog-close";
import "@videojs/html/ui/controls";
import "@videojs/html/ui/controls-content";
import "@videojs/html/ui/controls-group";
import "@videojs/html/ui/play-button";
import "@videojs/html/ui/time";
import "@videojs/html/ui/time-slider";
import "@videojs/html/ui/slider-track";
import "@videojs/html/ui/slider-buffer";
import "@videojs/html/ui/slider-fill";
import "@videojs/html/ui/slider-thumb";
import "@videojs/html/ui/slider-preview";
import "@videojs/html/ui/slider-value";
import "@videojs/html/ui/captions-button";
import "@videojs/html/ui/menu";
import "@videojs/html/ui/menu-content";
import "@videojs/html/ui/menu-radio-item";
import "@videojs/html/ui/captions-radio-group";
import "@videojs/html/ui/mute-button";
import "@videojs/html/ui/volume-popover";
import "@videojs/html/ui/volume-slider";
import "@videojs/html/ui/fullscreen-button";
import "@videojs/html/ui/hotkey";
import "@videojs/html/ui/gesture";
import "@videojs/html/ui/status-announcer";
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

registerIcons("ilo", {
  play: toSvg(TriangleRight24),
  pause: toSvg(Pause24),
  captions: toSvg(ClosedCaptions24),
  "volume-on": toSvg(SoundOn24),
  "volume-off": toSvg(SoundOff24),
  "fullscreen-enter": toSvg(Fullscreen24),
  "fullscreen-exit": toSvg(Reduce24),
});

// The design labels the "captions off" option in the subtitles menu "None".
registerI18n("en", { menu: { off: "None" } });
