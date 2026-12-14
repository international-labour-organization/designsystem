import { useId } from "react";
import classNames from "classnames";
import "./registerComponents";
import { VideoNewProps } from "./VideoNew.props";

// Note: React 18 sets `className` on custom elements as a literal `classname`
// attribute, so the Video.js elements below use `class` instead.

const playerClass = "ilo--video-player";

/**
 * The captions radio group clones this for each subtitle option and writes the
 * track's name into the `data-part="label"` element. Setting it as innerHTML puts
 * it in the template's content; JSX children would render as ordinary nodes.
 */
const captionsItemTemplate = {
  __html: `
    <media-menu-radio-item class="${playerClass}--captions-menu-item">
      <span class="${playerClass}--captions-menu-radio" aria-hidden="true"></span>
      <span data-part="label" class="${playerClass}--captions-menu-label"></span>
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
  const baseClass = "ilo--video";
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
            <media-container class={playerClass}>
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

              <media-poster class={`${playerClass}--poster`}>
                <img
                  alt=""
                  decoding="async"
                  className={`${playerClass}--poster-image`}
                />
              </media-poster>

              <media-error-dialog>
                <media-dialog-backdrop
                  class={`${playerClass}--dialog-backdrop`}
                />
                <media-dialog-popup class={`${playerClass}--dialog`}>
                  <media-dialog-title class={`${playerClass}--dialog-title`} />
                  <media-dialog-description
                    class={`${playerClass}--dialog-description`}
                  />
                  <media-dialog-close
                    class={`${playerClass}--button ${playerClass}--button__dialog-close`}
                  />
                </media-dialog-popup>
              </media-error-dialog>

              <media-controls>
                <media-controls-content class={`${playerClass}--controls`}>
                  {/* Initial and ended state */}
                  <media-controls-group
                    class={`${playerClass}--controls-start`}
                  >
                    <media-play-button
                      class={`${playerClass}--button ${playerClass}--button__large`}
                    >
                      <media-icon
                        family="ilo"
                        name="play"
                        class={`${playerClass}--icon ${playerClass}--icon__large`}
                      />
                    </media-play-button>
                    <media-time
                      type="duration"
                      class={`${playerClass}--duration`}
                    />
                  </media-controls-group>

                  {/* Playing state */}
                  <media-controls-group class={`${playerClass}--controls-bar`}>
                    <media-play-button
                      class={`${playerClass}--button ${playerClass}--button__play`}
                    >
                      <media-icon
                        family="ilo"
                        name="play"
                        class={`${playerClass}--icon ${playerClass}--icon__play`}
                      />
                      <media-icon
                        family="ilo"
                        name="pause"
                        class={`${playerClass}--icon ${playerClass}--icon__pause`}
                      />
                    </media-play-button>

                    <div className={`${playerClass}--progress`}>
                      <media-time-slider class={`${playerClass}--time-slider`}>
                        <media-slider-track
                          class={`${playerClass}--time-slider-track`}
                        >
                          <media-slider-buffer
                            class={`${playerClass}--time-slider-buffer`}
                          />
                          <media-slider-fill
                            class={`${playerClass}--time-slider-fill`}
                          />
                        </media-slider-track>
                        <media-slider-thumb
                          class={`${playerClass}--time-slider-thumb`}
                        />
                        <media-slider-preview
                          class={`${playerClass}--time-slider-preview`}
                        >
                          <media-slider-value
                            type="pointer"
                            class={`${playerClass}--time-slider-value`}
                          />
                        </media-slider-preview>
                      </media-time-slider>
                    </div>

                    <media-captions-button
                      menu-for={captionsMenuId}
                      class={`${playerClass}--button ${playerClass}--button__captions`}
                    >
                      <media-icon
                        family="ilo"
                        name="captions"
                        class={`${playerClass}--icon`}
                      />
                    </media-captions-button>
                    <media-menu
                      id={captionsMenuId}
                      side="top"
                      align="center"
                      class={`${playerClass}--popup ${playerClass}--captions-menu`}
                    >
                      <media-menu-content
                        class={`${playerClass}--captions-menu-content`}
                      >
                        <div
                          className={`${playerClass}--captions-menu-title`}
                          aria-hidden="true"
                        >
                          Choose subtitles
                        </div>
                        <media-captions-radio-group
                          class={`${playerClass}--captions-menu-group`}
                        >
                          <template
                            dangerouslySetInnerHTML={captionsItemTemplate}
                          />
                        </media-captions-radio-group>
                      </media-menu-content>
                    </media-menu>

                    <media-mute-button
                      commandfor={volumePopoverId}
                      class={`${playerClass}--button ${playerClass}--button__mute`}
                    >
                      <media-icon
                        family="ilo"
                        name="volume-off"
                        class={`${playerClass}--icon ${playerClass}--icon__volume-off`}
                      />
                      <media-icon
                        family="ilo"
                        name="volume-on"
                        class={`${playerClass}--icon ${playerClass}--icon__volume-on`}
                      />
                    </media-mute-button>
                    <media-volume-popover
                      id={volumePopoverId}
                      open-on-hover=""
                      delay="0"
                      close-delay="150"
                      side="top"
                      class={`${playerClass}--popup ${playerClass}--volume-popover`}
                    >
                      <media-volume-slider
                        orientation="vertical"
                        thumb-alignment="edge"
                        class={`${playerClass}--volume-slider`}
                      >
                        <media-slider-track
                          class={`${playerClass}--volume-slider-track`}
                        >
                          <media-slider-fill
                            class={`${playerClass}--volume-slider-fill`}
                          />
                        </media-slider-track>
                        <media-slider-thumb
                          class={`${playerClass}--volume-slider-thumb`}
                        />
                      </media-volume-slider>
                    </media-volume-popover>

                    <media-fullscreen-button
                      class={`${playerClass}--button ${playerClass}--button__fullscreen`}
                    >
                      <media-icon
                        family="ilo"
                        name="fullscreen-enter"
                        class={`${playerClass}--icon ${playerClass}--icon__fullscreen-enter`}
                      />
                      <media-icon
                        family="ilo"
                        name="fullscreen-exit"
                        class={`${playerClass}--icon ${playerClass}--icon__fullscreen-exit`}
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
                class={`${playerClass}--status-announcer`}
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
