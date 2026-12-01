import { useCallback, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import classNames from "classnames";
import "@videojs/html/video/player";
import "@ilo-org/videojs-skin";
import "@ilo-org/videojs-skin/skin.css";
import skinMarkup from "@ilo-org/videojs-skin/skin.html?raw";
import { VideoNewProps } from "./VideoNew.props";

const MEDIA_SLOT_SELECTOR = "[data-media-slot]";
const playerHtml = { __html: skinMarkup };

const VideoNew = ({
  src,
  className,
  caption,
  theme,
  poster,
  tracks,
  lang,
}: VideoNewProps) => {
  const baseClass = "ilo--video";
  const [player, setPlayer] = useState<HTMLElement | null>(null);

  const mediaSlot = useMemo(
    () => player?.querySelector<HTMLElement>(MEDIA_SLOT_SELECTOR) ?? null,
    [player]
  );

  const playerRef = useCallback((el: HTMLElement | null) => setPlayer(el), []);

  const videoClasses = classNames(className, {
    [baseClass]: true,
    [`${baseClass}__theme__${theme}`]: theme,
  });

  return (
    <figure className={videoClasses}>
      <div className={`${baseClass}--wrapper`}>
        <media-i18n lang={lang}>
          <video-player
            ref={playerRef}
            poster={poster?.src}
            style={{ display: "block", width: "100%", aspectRatio: "16 / 9" }}
            dangerouslySetInnerHTML={playerHtml}
          />
        </media-i18n>
        {mediaSlot &&
          createPortal(
            <>
              <video src={src} playsInline preload="auto">
                {tracks?.map((track) => (
                  <track
                    key={`${track.srclang}-${track.src}`}
                    kind={track.kind ?? "captions"}
                    src={track.src}
                    srcLang={track.srclang}
                    label={track.label}
                    default={track.default}
                  />
                ))}
              </video>
            </>,
            mediaSlot
          )}
      </div>
      {caption && (
        <figcaption className={`${baseClass}--caption`}>{caption}</figcaption>
      )}
    </figure>
  );
};

export default VideoNew;
