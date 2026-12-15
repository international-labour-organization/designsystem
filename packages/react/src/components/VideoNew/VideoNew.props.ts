import { ThemeTypes } from "../../types";

export interface Poster {
  src: string;
  alt: string;
}

export interface VideoTextTrack {
  src: string;
  srclang: string;
  label: string;
  kind?: "captions" | "subtitles";
  default?: boolean;
}

export interface VideoNewProps {
  src: string;

  /**
   * The kind of source `src` points to: "file" for a video file URL (default),
   * "hls" for an HLS manifest (.m3u8) URL, or "youtube" for a YouTube URL or
   * video id.
   */
  type?: "file" | "hls" | "youtube";

  /**
   * BCP 47 language tag for the player's labels (e.g. "fr"). Omit to inherit
   * the nearest ancestor `lang` attribute, falling back to English.
   */
  lang?: string;

  /**
   * Specify the caption for the image/video
   */
  caption?: string;

  /**
   * Specify an optional className to be added to your Media.
   */
  className?: string;

  /**
   * Specify the image src for the image
   */
  poster?: Poster;

  /**
   * Optional closed-caption tracks. Ignored for YouTube; captions come from YouTube
   * itself.
   */
  tracks?: VideoTextTrack[];

  /**
   * Specify the theme for the video component, either light or dark
   */
  theme?: ThemeTypes;
}
