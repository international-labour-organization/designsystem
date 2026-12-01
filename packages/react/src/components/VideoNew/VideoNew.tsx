import "@videojs/html/video/player";
import "@ilo-org/videojs-skin";
import "@ilo-org/videojs-skin/skin.css";
import skinMarkup from "@ilo-org/videojs-skin/skin.html?raw";

const VIDEO_SRC =
  "https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4";

const MEDIA_PLACEHOLDER = "<!-- Add a compatible media component here. -->";

const media = `
<video src="${VIDEO_SRC}" playsinline>
  <a href="https://videojs.org/help">Video player not working?</a>
</video>`;

const playerMarkup = skinMarkup.replace(MEDIA_PLACEHOLDER, media);

const VideoNew = () => {
  return (
    <video-player
      style={{ display: "block", width: "100%", aspectRatio: "16 / 9" }}
      dangerouslySetInnerHTML={{ __html: playerMarkup }}
    />
  );
};

export default VideoNew;
