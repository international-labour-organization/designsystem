import { useEffect, useState } from "react";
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
import { VideoProps } from "./Video.props";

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
  registerI18n("en", {
    // Custom text for the "captions off" option in the subtitles menu.
    menu: { off: "None" },
    // Custom key for the subtitles menu title.
    captions: { title: "Choose subtitles" },
  });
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

type MediaType = NonNullable<VideoProps["type"]>;

/**
 * Load custom media type players only when needed.
 * Prevents large downloads (e.g. hls.js)
 */
const mediaLoaders: Partial<
  Record<MediaType, { tag: string; load: () => Promise<unknown> }>
> = {
  hls: {
    tag: "hlsjs-video",
    load: () => import("@videojs/html/media/hlsjs-video"),
  },
  youtube: {
    tag: "youtube-video",
    load: () => import("@videojs/html/media/youtube-video"),
  },
};

const isMediaDefined = (type: MediaType) => {
  const loader = mediaLoaders[type];
  return (
    !loader ||
    (typeof customElements !== "undefined" && !!customElements.get(loader.tag))
  );
};

export const useMediaElement = (type: MediaType) => {
  const [ready, setReady] = useState(() => isMediaDefined(type));

  useEffect(() => {
    const loader = mediaLoaders[type];
    if (!loader) {
      return;
    }

    if (isMediaDefined(type)) {
      setReady(true);
      return;
    }

    let cancelled = false;
    setReady(false);
    loader
      .load()
      .then(() => {
        if (!cancelled) setReady(true);
      })
      .catch((error) => {
        console.error(`Failed to load the "${loader.tag}" element`, error);
      });

    return () => {
      cancelled = true;
    };
  }, [type]);

  return ready;
};
