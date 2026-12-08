import { useCallback, useId, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import classNames from "classnames";
import "@videojs/html/video/player";
import "@videojs/html/media/youtube-video";
import "@ilo-org/videojs-skin";
import "@ilo-org/videojs-skin/skin.css";
import skinMarkup from "@ilo-org/videojs-skin/skin.html?raw";
import { VideoNewProps } from "./VideoNew.props";

const MEDIA_SLOT_SELECTOR = "[data-media-slot]";
// Popups are linked to their trigger buttons by id, so each player needs its own.
const POPUP_ID_PREFIX = /ilo-video-popup-/g;

const VideoNew = ({
  src,
  youtube,
  className,
  caption,
  theme,
  poster,
  tracks,
  lang,
}: VideoNewProps) => {
  const baseClass = "ilo--video";
  const [player, setPlayer] = useState<HTMLElement | null>(null);
  const playerId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const playerHtml = useMemo(
    () => ({
      __html: skinMarkup.replace(
        POPUP_ID_PREFIX,
        `ilo-video-popup-${playerId}-`
      ),
    }),
    [playerId]
  );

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
              {youtube ? (
                <youtube-video
                  src={src}
                  playsinline="true"
                  preload="metadata"
                />
              ) : (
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
              )}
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
