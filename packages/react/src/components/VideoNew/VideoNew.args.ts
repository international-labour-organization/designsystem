import { VideoNewProps } from "./VideoNew.props";

export const videofile: VideoNewProps = {
  className: "image",
  caption:
    "The ILO brings together governments, employers and workers to set labour standards and promote decent work.",
  poster: {
    src: "/media-file-poster.jpg",
    alt: "The ILO logo on a blue background",
  },
  src: "/video-example.mp4",
  theme: "light",
};

export const videofileWithCaptions: VideoNewProps = {
  className: "image",
  caption:
    "The ILO brings together governments, employers and workers to set labour standards and promote decent work.",
  poster: {
    src: "/media-file-poster.jpg",
    alt: "The ILO logo on a blue background",
  },
  tracks: [
    {
      src: "/video-example.en.vtt",
      srclang: "en",
      label: "English",
      kind: "captions",
      default: true,
    },
    {
      src: "/video-example.es.vtt",
      srclang: "es",
      label: "Spanish",
      kind: "captions",
    },
  ],
  src: "/video-example.mp4",
  theme: "light",
};

/**
 * Sample prop definitions for VideoNew's enumerable properties (imported in stories and tests).
 */
const videoNewArgs = {
  videofile,
  videofileWithCaptions,
};

export default videoNewArgs;
