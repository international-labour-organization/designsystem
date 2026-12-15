// Video.js icons and translations used by the VideoNew component.
import { registerI18n } from "@videojs/html/i18n";
import { registerIcons } from "@videojs/html/icons";
import {
  ClosedCaptions24,
  Fullscreen24,
  Pause24,
  Reduce24,
  SoundOff24,
  SoundOn24,
  TriangleRight24,
} from "@ilo-org/icons";

// Serialise an @ilo-org/icons descriptor to SVG markup.
const toSvg = ({ elem, attrs, content = [] }) => {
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
