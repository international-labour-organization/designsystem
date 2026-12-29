import { createRef } from "react";
import { render, waitFor } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Video } from "../../src/components/Video";
import videoArgs from "../../src/components/Video/Video.args";

const getPlayer = (container: HTMLElement) => ({
  figure: container.querySelector("figure"),
  video: container.querySelector("video"),
  youtube: container.querySelector("iframe"),
  player: container.querySelector(".ilo--video--player"),
  poster: container.querySelector(".ilo--video--poster-image"),
  caption: container.querySelector("figcaption"),
  tracks: container.querySelectorAll("track"),
});

describe("Video", () => {
  describe("source types", () => {
    it("renders correctly with defaults", () => {
      const { container } = render(<Video src="/video-example.mp4" />);
      const { video, youtube, player, poster, caption, tracks } =
        getPlayer(container);

      expect(video).toBeInTheDocument();
      expect(video).toHaveAttribute("src", "/video-example.mp4");
      expect(youtube).not.toBeInTheDocument();
      expect(caption).not.toBeInTheDocument();
      expect(poster).not.toHaveAttribute("src");
      expect(tracks).toHaveLength(0);
      expect(player).not.toHaveAttribute("lang");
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
      const { figure, player, poster, caption, tracks } = getPlayer(container);

      expect(figure).toHaveClass(
        "ilo--video",
        "custom-class",
        "ilo--video__theme__dark"
      );
      expect(player).toHaveAttribute("lang", "fr");
      expect(caption).toHaveTextContent("A video caption");
      expect(caption).toHaveClass("ilo--video--caption");
      expect(poster).toHaveAttribute("src", "/poster.jpg");
      expect(tracks).toHaveLength(1);
      expect(tracks[0]).toHaveAttribute("src", "/video-example.en.vtt");
      expect(tracks[0]).toHaveAttribute("srclang", "en");
      expect(tracks[0]).toHaveAttribute("label", "English");
      expect(tracks[0]).toHaveAttribute("kind", "captions");
    });

    it("renders a native video element for a media file", () => {
      const { container } = render(<Video {...videoArgs.videofile} />);
      const { video, youtube } = getPlayer(container);

      expect(video).toBeInTheDocument();
      expect(video).toHaveAttribute("src", videoArgs.videofile.src);
      expect(video).toHaveAttribute("playsinline");
      expect(video).toHaveAttribute("preload", "auto");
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

    it("renders a video element with tracks for an HLS source", async () => {
      const { container } = render(<Video {...videoArgs.hls} />);
      // The HLS player is code split and only rendered after load.
      await waitFor(() =>
        expect(container.querySelector("video")).toBeInTheDocument()
      );
      const { video, youtube } = getPlayer(container);

      expect(video).toHaveClass("ilo--video--hls");
      expect(video).toHaveAttribute("crossorigin", "anonymous");
      expect(video).toHaveAttribute("playsinline");
      expect(video?.querySelectorAll("track")).toHaveLength(1);
      expect(youtube).not.toBeInTheDocument();
    });

    it("renders a YouTube embed for a YouTube source", async () => {
      const { container } = render(<Video {...videoArgs.youtube} />);
      // The YouTube player is code split and only rendered after load.
      await waitFor(() =>
        expect(container.querySelector("iframe")).toBeInTheDocument()
      );
      const { video, youtube } = getPlayer(container);

      expect(youtube?.getAttribute("src")).toMatch(
        /^https:\/\/www\.youtube(-nocookie)?\.com\/embed\/X72_A4_6zjU/
      );
      expect(video).not.toBeInTheDocument();
    });
  });

  it("forwards the player store to the ref", () => {
    const ref = createRef();
    const { unmount } = render(<Video ref={ref} src="/video-example.mp4" />);

    expect(ref.current).toHaveProperty("play", expect.any(Function));
    expect(ref.current).toHaveProperty("paused", true);

    unmount();
    expect(ref.current).toBeNull();
  });
});
