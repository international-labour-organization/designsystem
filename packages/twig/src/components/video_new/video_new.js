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
import { toSvg } from "@ilo-org/utils";

// Drop the fixed width and height so Video.js can control the icon size,
// and set aria-hidden just like Video.js's default icons.
const iconAttrs = { width: null, height: null, "aria-hidden": "true" };

export const registerVideoIcons = () => {
  registerIcons("ilo", {
    play: toSvg(TriangleRight24, iconAttrs),
    pause: toSvg(Pause24, iconAttrs),
    captions: toSvg(ClosedCaptions24, iconAttrs),
    "volume-on": toSvg(SoundOn24, iconAttrs),
    "volume-off": toSvg(SoundOff24, iconAttrs),
    "fullscreen-enter": toSvg(Fullscreen24, iconAttrs),
    "fullscreen-exit": toSvg(Reduce24, iconAttrs),
  });
};

export const registerVideoI18n = () => {
  // The design labels the "captions off" option in the subtitles menu "None".
  registerI18n("en", {
    menu: { off: "None" },
    // Custom key for the subtitles menu title.
    captions: { title: "Choose subtitles" },
  });
};
