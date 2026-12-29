// Types for the parts of `@videojs/react` used by the Video component.
// The types shipped by Video.js use TS5 syntax, which TS4 cannot parse
//
// TODO: Remove this file and the `paths` entries after upgrading to TS 5+
// and setting `moduleResolution` to `bundler`.

declare module "@videojs/react" {
  type Part<Props = unknown> = React.ComponentType<
    React.HTMLAttributes<HTMLElement> & {
      className?: string;
      style?: React.CSSProperties;
      render?: React.ReactElement;
    } & Props
  >;

  interface PopupRootProps {
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    children?: React.ReactNode;
  }

  interface SliderRootProps {
    orientation?: "horizontal" | "vertical";
    thumbAlignment?: "center" | "edge";
  }

  // i18n
  interface TranslationTree {
    [key: string]: string | TranslationTree;
  }
  export function registerI18n(
    locale: string,
    translations: TranslationTree
  ): void;
  export const I18nProvider: React.FC<
    React.PropsWithChildren<{
      locale?: string;
      langRootRef?: React.RefObject<Element | null>;
    }>
  >;
  export const Text: Part<{ token?: string }>;

  // Player
  export function createPlayer(config: {
    features: unknown;
    displayName?: string;
  }): {
    Player: React.FC<React.PropsWithChildren<{ poster?: string }>>;
    usePlayer: () => unknown;
  };
  export const Container: Part;

  // UI
  export const Poster: {
    Root: Part;
    Image: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement>>;
  };
  export const ErrorDialog: {
    Root: React.FC<React.PropsWithChildren>;
    Backdrop: Part;
    Popup: Part;
    Title: Part;
    Description: Part;
    Close: Part;
  };
  export const Controls: {
    Root: React.FC<React.PropsWithChildren>;
    Content: Part;
    Group: Part;
  };
  export const PlayButton: Part;
  export const MuteButton: Part;
  export const CaptionsButton: Part;
  export const FullscreenButton: Part;
  export const Time: {
    Value: Part<{ type?: "current" | "duration" | "remaining" }>;
  };
  export const TimeSlider: {
    Root: Part<SliderRootProps>;
    Track: Part;
    Buffer: Part;
    Fill: Part;
    Thumb: Part;
    Preview: Part;
    Value: Part<{ type?: "current" | "pointer" }>;
  };
  export const VolumeSlider: {
    Root: Part<SliderRootProps>;
    Track: Part;
    Fill: Part;
    Thumb: Part;
  };
  export const VolumePopover: {
    Root: React.FC<
      PopupRootProps & {
        openOnHover?: boolean;
        delay?: number;
        closeDelay?: number;
      }
    >;
    Trigger: Part;
    Popup: Part;
  };

  interface MenuRadioItemProps {
    value: string;
    disabled?: boolean;
    children?: React.ReactNode;
  }
  export const Menu: {
    Root: React.FC<PopupRootProps>;
    Trigger: Part;
    Popup: Part;
    Content: Part;
    RadioItem: Part<MenuRadioItemProps>;
  };
  export const CaptionsRadioGroup: {
    Root: React.FC<React.PropsWithChildren>;
    Options: Part<{
      renderItem: (
        props: MenuRadioItemProps,
        item: { label: string; checked: boolean }
      ) => React.ReactElement;
    }>;
  };

  // Behaviors
  export const Hotkey: React.FC<{
    keys: string;
    action: string;
    value?: number;
  }>;
  export const Gesture: React.FC<{
    type: "tap" | "doubletap";
    action: string;
    pointer?: "mouse" | "touch" | "pen";
    region?: "left" | "center" | "right";
  }>;
  export const StatusAnnouncer: Part;
}

declare module "@videojs/react/video" {
  export const videoFeatures: unknown;
  export const Video: React.ComponentType<
    React.VideoHTMLAttributes<HTMLVideoElement> & { fallback?: React.ReactNode }
  >;
}

declare module "@videojs/react/media/hlsjs-video" {
  export const HlsJsVideo: React.ComponentType<
    React.VideoHTMLAttributes<HTMLVideoElement> & { fallback?: React.ReactNode }
  >;
}

declare module "@videojs/react/media/youtube-video" {
  export const YouTubeVideo: React.ComponentType<{
    src?: string;
    playsInline?: boolean;
    preload?: "none" | "metadata" | "auto";
  }>;
}
