import { render, waitFor } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Video } from "../../src/components/Video";
import videoArgs from "../../src/components/Video/Video.args";

const getPlayer = (container: HTMLElement) => ({
  figure: container.querySelector("figure"),
  video: container.querySelector("video"),
  hls: container.querySelector("hlsjs-video"),
  youtube: container.querySelector("youtube-video"),
  player: container.querySelector("video-player"),
  i18n: container.querySelector("media-i18n"),
  caption: container.querySelector("figcaption"),
  tracks: container.querySelectorAll("track"),
});

describe("Video", () => {
  describe("source types", () => {
    it("renders correctly with defaults", () => {
      const { container } = render(<Video src="/video-example.mp4" />);
      const { video, hls, youtube, player, i18n, caption, tracks } =
        getPlayer(container);

      expect(video).toBeInTheDocument();
      expect(video).toHaveAttribute("src", "/video-example.mp4");
      expect(hls).not.toBeInTheDocument();
      expect(youtube).not.toBeInTheDocument();
      expect(caption).not.toBeInTheDocument();
      expect(player).not.toHaveAttribute("poster");
      expect(tracks).toHaveLength(0);
      expect(i18n).not.toHaveAttribute("lang");
    });

    it("renders the optional props", () => {
      const { container } = render(
        <Video
          src="/video-example.mp4"
          className="custom-class"
          theme="dark"
          lang="fr"
          caption="A video caption"
          poster={{ src: "/poster.jpg", alt: "A poster" }}
          tracks={[
            {
              src: "/video-example.en.vtt",
              srclang: "en",
              label: "English",
            },
          ]}
        />
      );
      const { figure, player, i18n, caption, tracks } = getPlayer(container);

      expect(figure).toHaveClass(
        "ilo--video",
        "custom-class",
        "ilo--video__theme__dark"
      );
      expect(i18n).toHaveAttribute("lang", "fr");
      expect(caption).toHaveTextContent("A video caption");
      expect(caption).toHaveClass("ilo--video--caption");
      expect(player).toHaveAttribute("poster", "/poster.jpg");
      expect(tracks).toHaveLength(1);
      expect(tracks[0]).toHaveAttribute("src", "/video-example.en.vtt");
      expect(tracks[0]).toHaveAttribute("srclang", "en");
      expect(tracks[0]).toHaveAttribute("label", "English");
      expect(tracks[0]).toHaveAttribute("kind", "captions");
    });

    it("renders a native video element for a media file", () => {
      const { container } = render(<Video {...videoArgs.videofile} />);
      const { video, hls, youtube } = getPlayer(container);

      expect(video).toBeInTheDocument();
      expect(video).toHaveAttribute("src", videoArgs.videofile.src);
      expect(video).toHaveAttribute("playsinline");
      expect(video).toHaveAttribute("preload", "auto");
      expect(hls).not.toBeInTheDocument();
      expect(youtube).not.toBeInTheDocument();
    });

    it("renders caption tracks inside the native video element", () => {
      const { container } = render(
        <Video {...videoArgs.videofileWithCaptions} />
      );
      const { video } = getPlayer(container);

      expect(video).toBeInTheDocument();
      expect(video?.querySelectorAll("track")).toHaveLength(2);
    });

    it("renders an hlsjs-video element for an HLS source", async () => {
      const { container } = render(<Video {...videoArgs.hls} />);
      // The hlsjs-video element is code split and only rendered after load.
      await waitFor(() =>
        expect(container.querySelector("hlsjs-video")).toBeInTheDocument()
      );
      const { video, hls, youtube } = getPlayer(container);

      expect(hls).toBeInTheDocument();
      expect(hls).toHaveAttribute("src", videoArgs.hls.src);
      expect(hls).toHaveAttribute("crossorigin", "anonymous");
      expect(hls).toHaveAttribute("playsinline");
      expect(hls).toHaveAttribute("preload", "metadata");
      expect(hls?.querySelectorAll("track")).toHaveLength(1);
      expect(video).not.toBeInTheDocument();
      expect(youtube).not.toBeInTheDocument();
    });

    it("renders a youtube-video element for a YouTube source", async () => {
      const { container } = render(<Video {...videoArgs.youtube} />);
      // The youtube-video element is code split and only rendered after load.
      await waitFor(() =>
        expect(container.querySelector("youtube-video")).toBeInTheDocument()
      );
      const { video, hls, youtube } = getPlayer(container);

      expect(youtube).toBeInTheDocument();
      expect(youtube).toHaveAttribute("src", videoArgs.youtube.src);
      expect(youtube).toHaveAttribute("playsinline", "true");
      expect(youtube).toHaveAttribute("preload", "metadata");
      expect(video).not.toBeInTheDocument();
      expect(hls).not.toBeInTheDocument();
    });
  });
});
