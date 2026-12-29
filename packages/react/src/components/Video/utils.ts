import { ComponentType, lazy } from "react";
import { registerI18n } from "@videojs/react";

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
  { keys: "Home", action: "seekToPercent", value: 0 },
  { keys: "End", action: "seekToPercent", value: 100 },
  { keys: "f", action: "toggleFullscreen" },
  { keys: "c", action: "toggleSubtitles" },
];

export const gestures = [
  { type: "tap", action: "togglePaused", pointer: "mouse", region: "center" },
  { type: "tap", action: "toggleControls", pointer: "touch" },
  { type: "doubletap", action: "toggleFullscreen", region: "center" },
] as const;

/**
 * Load a custom media type only when it's needed, to prevent large downloads
 * (e.g. hls.js). When loading fails, render nothing instead of throwing, which
 * would take down the page around the player.
 */
const lazyMedia = <Props>(
  name: string,
  load: () => Promise<ComponentType<Props>>
) =>
  lazy(async (): Promise<{ default: ComponentType<Props> }> => {
    try {
      return { default: await load() };
    } catch (error) {
      console.error(`Failed to load the "${name}" component`, error);
      return { default: () => null };
    }
  });

export const LazyHlsVideo = lazyMedia("HlsJsVideo", () =>
  import("@videojs/react/media/hlsjs-video").then((m) => m.HlsJsVideo)
);

export const LazyYouTubeVideo = lazyMedia("YouTubeVideo", () =>
  import("@videojs/react/media/youtube-video").then((m) => m.YouTubeVideo)
);
