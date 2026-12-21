// Types for the Video.js modules and custom elements
// TODO: The module declarations here could be removed after upgrading TypeScript 5+ and setting `moduleResolution` to `bundler`.

declare module "@videojs/html/i18n" {
  interface TranslationTree {
    [key: string]: string | TranslationTree;
  }

  export function registerI18n(
    locale: string,
    translations: TranslationTree
  ): void;
}

declare module "@videojs/html/icons" {
  export function registerIcons(
    family: string,
    icons: Record<string, string>
  ): void;
}

// Imported only for their side effects (registering the custom elements).
declare module "@videojs/html/video/*" {}
declare module "@videojs/html/media/*" {}
declare module "@videojs/html/ui/*" {}

declare namespace VideoJS {
  // React 18 doesn't map `className` to `class` on custom elements, so allow
  // `class` and disallow `className`.
  type VideoElement<Attributes = unknown> = Omit<
    React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>,
    "className"
  > & { class?: string } & Attributes;

  interface MediaAttributes {
    src?: string;
    preload?: "none" | "metadata" | "auto";
    playsinline?: string;
    crossorigin?: "anonymous" | "use-credentials";
  }

  interface PopupAttributes {
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    "open-on-hover"?: string;
    delay?: string;
    "close-delay"?: string;
  }

  interface SliderAttributes {
    orientation?: "horizontal" | "vertical";
    "thumb-alignment"?: "center" | "edge";
  }
}

declare namespace JSX {
  interface IntrinsicElements {
    "video-player": VideoJS.VideoElement<{ poster?: string }>;
    "youtube-video": VideoJS.VideoElement<VideoJS.MediaAttributes>;
    "hlsjs-video": VideoJS.VideoElement<VideoJS.MediaAttributes>;
    "media-i18n": VideoJS.VideoElement;
    "media-text": VideoJS.VideoElement<{ token: string }>;
    "media-icon": VideoJS.VideoElement<{ family?: string; name: string }>;
    "media-container": VideoJS.VideoElement;
    "media-poster": VideoJS.VideoElement;
    "media-error-dialog": VideoJS.VideoElement;
    "media-dialog-backdrop": VideoJS.VideoElement;
    "media-dialog-popup": VideoJS.VideoElement;
    "media-dialog-title": VideoJS.VideoElement;
    "media-dialog-description": VideoJS.VideoElement;
    "media-dialog-close": VideoJS.VideoElement;
    "media-controls": VideoJS.VideoElement;
    "media-controls-content": VideoJS.VideoElement;
    "media-controls-group": VideoJS.VideoElement;
    "media-play-button": VideoJS.VideoElement;
    "media-time": VideoJS.VideoElement<{
      type?: "current" | "duration" | "remaining";
    }>;
    "media-time-slider": VideoJS.VideoElement<VideoJS.SliderAttributes>;
    "media-slider-track": VideoJS.VideoElement;
    "media-slider-buffer": VideoJS.VideoElement;
    "media-slider-fill": VideoJS.VideoElement;
    "media-slider-thumb": VideoJS.VideoElement;
    "media-slider-preview": VideoJS.VideoElement;
    "media-slider-value": VideoJS.VideoElement<{
      type?: "current" | "pointer";
    }>;
    "media-captions-button": VideoJS.VideoElement<{ "menu-for"?: string }>;
    "media-menu": VideoJS.VideoElement<VideoJS.PopupAttributes>;
    "media-menu-content": VideoJS.VideoElement;
    "media-captions-radio-group": VideoJS.VideoElement;
    "media-mute-button": VideoJS.VideoElement<{ commandfor?: string }>;
    "media-volume-popover": VideoJS.VideoElement<VideoJS.PopupAttributes>;
    "media-volume-slider": VideoJS.VideoElement<VideoJS.SliderAttributes>;
    "media-fullscreen-button": VideoJS.VideoElement;
    "media-hotkey": VideoJS.VideoElement<{
      keys: string;
      action: string;
      value?: string;
    }>;
    "media-gesture": VideoJS.VideoElement<{
      type: string;
      action: string;
      pointer?: string;
      region?: string;
    }>;
    "media-status-announcer": VideoJS.VideoElement;
  }
}
