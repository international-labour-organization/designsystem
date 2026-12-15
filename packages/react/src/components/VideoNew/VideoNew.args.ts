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
  type: "file",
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
  type: "file",
  theme: "light",
};

export const hls: VideoNewProps = {
  className: "image",
  poster: {
    src: "https://storylab.fra1.cdn.digitaloceanspaces.com/videos/systemic-change/kailash/poster.jpg",
    alt: "",
  },
  tracks: [
    {
      src: "https://storylab.fra1.cdn.digitaloceanspaces.com/videos/systemic-change/kailash/captions/en.vtt",
      srclang: "en",
      label: "English",
      kind: "captions",
      default: true,
    },
  ],
  src: "https://storylab.fra1.cdn.digitaloceanspaces.com/videos/systemic-change/kailash/master.m3u8",
  type: "hls",
  theme: "light",
};

export const youtube: VideoNewProps = {
  caption:
    "Indigenous entrepreneur Celestina Ábalos runs a tourism business in the UNESCO World Heritage site of Quebrada de Humahuaca in northern Argentina. ©ILO/Ivar Velasquez",
  className: "image",
  poster: {
    src: "/youtube-video-poster.avif",
    alt: "An smiling woman with gray hair holds a bowl full of corn in front of her home.",
  },
  src: "https://youtu.be/X72_A4_6zjU",
  type: "youtube",
  theme: "light",
};

/**
 * Sample prop definitions for VideoNew's enumerable properties (imported in stories and tests).
 */
const videoNewArgs = {
  videofile,
  videofileWithCaptions,
  hls,
  youtube,
};

export default videoNewArgs;
