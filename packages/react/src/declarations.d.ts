import videojs from "video.js";

declare module "*.svg" {
  const content: string;
  export default content;
}

declare module "*.png" {
  const content: string;
  export default content;
}

declare module "*.jpg" {
  const content: string;
  export default content;
}

declare module "*?raw" {
  const content: string;
  export default content;
}

declare module "video.js" {
  interface VideoJsPlayerOptionsAugmentation extends videojs.PlayerOptions {
    liveTracker: boolean;
    textTrackSettings: boolean;
    errorDisplay: boolean;
    resizeManager: boolean;
    dataSetup: {
      techOrder: string[];
    };
  }

  type ILOVideo = (
    id: string | HTMLVideoElement,
    options: VideoJsPlayerOptionsAugmentation,
    ready?: () => void
  ) => videojs.Player;
}

declare module "videojs-youtube" {}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "video-player": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & { poster?: string };
      "media-poster": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & { class?: string };
      "youtube-video": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        src?: string;
        poster?: string;
        preload?: "none" | "metadata" | "auto";
        playsinline?: string;
      };
      "media-i18n": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      >;
    }
  }
}
