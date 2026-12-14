import { useId } from "react";
import classNames from "classnames";
import "./registerComponents";
import { VideoNewProps } from "./VideoNew.props";

// Note: React 18 sets `className` on custom elements as a literal `classname`
// attribute, so the Video.js elements below use `class` instead.

const baseClass = "ilo--video-new";

/**
 * The captions radio group clones this for each subtitle option and writes the
 * track's name into the `data-part="label"` element. Setting it as innerHTML puts
 * it in the template's content; JSX children would render as ordinary nodes.
 */
const captionsItemTemplate = {
  __html: `
    <media-menu-radio-item class="${baseClass}--captions-menu-item">
      <span class="${baseClass}--captions-menu-radio" aria-hidden="true"></span>
      <span data-part="label" class="${baseClass}--captions-menu-label"></span>
    </media-menu-radio-item>
  `,
};

const hotkeys = [
  { keys: "Space", action: "togglePaused" },
  { keys: "k", action: "togglePaused" },
  { keys: "m", action: "toggleMuted" },
  { keys: "ArrowRight", action: "seekStep" },
  { keys: "ArrowLeft", action: "seekStep" },
  { keys: "l", action: "seekStep" },
  { keys: "j", action: "seekStep" },
  { keys: "ArrowUp", action: "volumeStep" },
  { keys: "ArrowDown", action: "volumeStep" },
  { keys: "0-9", action: "seekToPercent" },
  { keys: "Home", action: "seekToPercent", value: "0" },
  { keys: "End", action: "seekToPercent", value: "100" },
  { keys: "f", action: "toggleFullscreen" },
  { keys: "c", action: "toggleSubtitles" },
];

const gestures = [
  { type: "tap", action: "togglePaused", pointer: "mouse", region: "center" },
  { type: "tap", action: "toggleControls", pointer: "touch" },
  { type: "doubletap", action: "toggleFullscreen", region: "center" },
];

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
  // Popups are linked to their trigger buttons by id, so each player needs its own.
  const popupId = `ilo-video-popup-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const captionsMenuId = `${popupId}-captions`;
  const volumePopoverId = `${popupId}-volume`;

  const videoClasses = classNames(className, {
    [baseClass]: true,
    [`${baseClass}__theme__${theme}`]: theme,
  });

  return (
    <figure className={videoClasses}>
      <div className={`${baseClass}--wrapper`}>
        <media-i18n lang={lang}>
          <video-player
            poster={poster?.src}
            style={{ display: "block", width: "100%", aspectRatio: "16 / 9" }}
          >
            <media-container class={`${baseClass}--player`}>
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

              <media-poster class={`${baseClass}--poster`}>
                <img
                  alt=""
                  decoding="async"
                  className={`${baseClass}--poster-image`}
                />
              </media-poster>

              <media-error-dialog>
                <media-dialog-backdrop
                  class={`${baseClass}--dialog-backdrop`}
                />
                <media-dialog-popup class={`${baseClass}--dialog`}>
                  <media-dialog-title class={`${baseClass}--dialog-title`} />
                  <media-dialog-description
                    class={`${baseClass}--dialog-description`}
                  />
                  <media-dialog-close
                    class={`${baseClass}--button ${baseClass}--button__dialog-close`}
                  />
                </media-dialog-popup>
              </media-error-dialog>

              <media-controls>
                <media-controls-content class={`${baseClass}--controls`}>
                  {/* Initial and ended state */}
                  <media-controls-group class={`${baseClass}--controls-start`}>
                    <media-play-button
                      class={`${baseClass}--button ${baseClass}--button__large`}
                    >
                      <media-icon
                        family="ilo"
                        name="play"
                        class={`${baseClass}--icon ${baseClass}--icon__large`}
                      />
                    </media-play-button>
                    <media-time
                      type="duration"
                      class={`${baseClass}--duration`}
                    />
                  </media-controls-group>

                  {/* Playing state */}
                  <media-controls-group class={`${baseClass}--controls-bar`}>
                    <media-play-button
                      class={`${baseClass}--button ${baseClass}--button__play`}
                    >
                      <media-icon
                        family="ilo"
                        name="play"
                        class={`${baseClass}--icon ${baseClass}--icon__play`}
                      />
                      <media-icon
                        family="ilo"
                        name="pause"
                        class={`${baseClass}--icon ${baseClass}--icon__pause`}
                      />
                    </media-play-button>

                    <div className={`${baseClass}--progress`}>
                      <media-time-slider class={`${baseClass}--time-slider`}>
                        <media-slider-track
                          class={`${baseClass}--time-slider-track`}
                        >
                          <media-slider-buffer
                            class={`${baseClass}--time-slider-buffer`}
                          />
                          <media-slider-fill
                            class={`${baseClass}--time-slider-fill`}
                          />
                        </media-slider-track>
                        <media-slider-thumb
                          class={`${baseClass}--time-slider-thumb`}
                        />
                        <media-slider-preview
                          class={`${baseClass}--time-slider-preview`}
                        >
                          <media-slider-value
                            type="pointer"
                            class={`${baseClass}--time-slider-value`}
                          />
                        </media-slider-preview>
                      </media-time-slider>
                    </div>

                    <media-captions-button
                      menu-for={captionsMenuId}
                      class={`${baseClass}--button ${baseClass}--button__captions`}
                    >
                      <media-icon
                        family="ilo"
                        name="captions"
                        class={`${baseClass}--icon`}
                      />
                    </media-captions-button>
                    <media-menu
                      id={captionsMenuId}
                      side="top"
                      align="center"
                      class={`${baseClass}--popup ${baseClass}--captions-menu`}
                    >
                      <media-menu-content
                        class={`${baseClass}--captions-menu-content`}
                      >
                        <div
                          className={`${baseClass}--captions-menu-title`}
                          aria-hidden="true"
                        >
                          Choose subtitles
                        </div>
                        <media-captions-radio-group
                          class={`${baseClass}--captions-menu-group`}
                        >
                          <template
                            dangerouslySetInnerHTML={captionsItemTemplate}
                          />
                        </media-captions-radio-group>
                      </media-menu-content>
                    </media-menu>

                    <media-mute-button
                      commandfor={volumePopoverId}
                      class={`${baseClass}--button ${baseClass}--button__mute`}
                    >
                      <media-icon
                        family="ilo"
                        name="volume-off"
                        class={`${baseClass}--icon ${baseClass}--icon__volume-off`}
                      />
                      <media-icon
                        family="ilo"
                        name="volume-on"
                        class={`${baseClass}--icon ${baseClass}--icon__volume-on`}
                      />
                    </media-mute-button>
                    <media-volume-popover
                      id={volumePopoverId}
                      open-on-hover=""
                      delay="0"
                      close-delay="150"
                      side="top"
                      class={`${baseClass}--popup ${baseClass}--volume-popover`}
                    >
                      <media-volume-slider
                        orientation="vertical"
                        thumb-alignment="edge"
                        class={`${baseClass}--volume-slider`}
                      >
                        <media-slider-track
                          class={`${baseClass}--volume-slider-track`}
                        >
                          <media-slider-fill
                            class={`${baseClass}--volume-slider-fill`}
                          />
                        </media-slider-track>
                        <media-slider-thumb
                          class={`${baseClass}--volume-slider-thumb`}
                        />
                      </media-volume-slider>
                    </media-volume-popover>

                    <media-fullscreen-button
                      class={`${baseClass}--button ${baseClass}--button__fullscreen`}
                    >
                      <media-icon
                        family="ilo"
                        name="fullscreen-enter"
                        class={`${baseClass}--icon ${baseClass}--icon__fullscreen-enter`}
                      />
                      <media-icon
                        family="ilo"
                        name="fullscreen-exit"
                        class={`${baseClass}--icon ${baseClass}--icon__fullscreen-exit`}
                      />
                    </media-fullscreen-button>
                  </media-controls-group>
                </media-controls-content>
              </media-controls>

              {hotkeys.map((hotkey) => (
                <media-hotkey key={hotkey.keys} {...hotkey} />
              ))}
              {gestures.map((gesture) => (
                <media-gesture
                  key={`${gesture.type}-${gesture.action}`}
                  {...gesture}
                />
              ))}

              <media-status-announcer
                class={`${baseClass}--status-announcer`}
              />
            </media-container>
          </video-player>
        </media-i18n>
      </div>
      {caption && (
        <figcaption className={`${baseClass}--caption`}>{caption}</figcaption>
      )}
    </figure>
  );
};

export default VideoNew;
