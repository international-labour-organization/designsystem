import { forwardRef, useId } from "react";
import classNames from "classnames";
import { VideoProps } from "./Video.props";
import {
  gestures,
  hotkeys,
  registerVideoI18n,
  registerVideoIcons,
  useMediaElement,
} from "./utils";

// Import Video.js web components
import "@videojs/html/i18n";
import "@videojs/html/video/player";
import "@videojs/html/ui/container";
import "@videojs/html/ui/poster";
import "@videojs/html/ui/error-dialog";
import "@videojs/html/ui/dialog-backdrop";
import "@videojs/html/ui/dialog-popup";
import "@videojs/html/ui/dialog-title";
import "@videojs/html/ui/dialog-description";
import "@videojs/html/ui/dialog-close";
import "@videojs/html/ui/controls";
import "@videojs/html/ui/controls-content";
import "@videojs/html/ui/controls-group";
import "@videojs/html/ui/play-button";
import "@videojs/html/ui/time";
import "@videojs/html/ui/time-slider";
import "@videojs/html/ui/slider-track";
import "@videojs/html/ui/slider-buffer";
import "@videojs/html/ui/slider-fill";
import "@videojs/html/ui/slider-thumb";
import "@videojs/html/ui/slider-preview";
import "@videojs/html/ui/slider-value";
import "@videojs/html/ui/captions-button";
import "@videojs/html/ui/menu";
import "@videojs/html/ui/menu-content";
import "@videojs/html/ui/menu-radio-item";
import "@videojs/html/ui/captions-radio-group";
import "@videojs/html/ui/mute-button";
import "@videojs/html/ui/volume-popover";
import "@videojs/html/ui/volume-slider";
import "@videojs/html/ui/fullscreen-button";
import "@videojs/html/ui/hotkey";
import "@videojs/html/ui/gesture";
import "@videojs/html/ui/status-announcer";

registerVideoIcons();
registerVideoI18n();

// Note: React 18 sets `className` on custom elements as a literal `classname`
// attribute, so the Video.js elements below use `class` instead.
const baseClass = "ilo--video";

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

/**
 * TODO: Use types from the Video.js after upgrading to TypeScript 5+
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type VideoPlayerElement = HTMLElement & { store: any };

/**
 * The forwarded ref points to the `<video-player>` element; use its `store` to
 * control the player (e.g. `ref.current?.store.play()`).
 * https://videojs.org/docs/framework/html/reference/api/player-store
 */
const Video = forwardRef<VideoPlayerElement, VideoProps>(
  (
    { src, type = "file", className, caption, theme, poster, tracks, lang },
    ref
  ) => {
    // Popups are linked to their trigger buttons by id, so each player needs its own.
    const id = useId();
    // VideoJS popups doesn't work with special characters in the id so strip them
    const popupId = `ilo-video-popup-${id.replace(/[^a-zA-Z0-9_-]/g, "")}`;
    const captionsMenuId = `${popupId}-captions`;
    const volumePopoverId = `${popupId}-volume`;

    // HLS and YouTube elements are loaded on demand, only for players that use them.
    const mediaReady = useMediaElement(type);

    const videoClasses = classNames(className, {
      [baseClass]: true,
      [`${baseClass}__theme__${theme}`]: theme,
    });

    const trackElements = tracks?.map((track) => (
      <track
        key={`${track.srclang}-${track.src}`}
        kind={track.kind ?? "captions"}
        src={track.src}
        srcLang={track.srclang}
        label={track.label}
        default={track.default}
      />
    ));

    return (
      <figure className={videoClasses}>
        <div className={`${baseClass}--wrapper`}>
          <media-i18n lang={lang}>
            <video-player
              ref={ref}
              poster={poster?.src}
              style={{ display: "block", width: "100%", aspectRatio: "16 / 9" }}
            >
              <media-container class={`${baseClass}--player`}>
                {type === "youtube" && mediaReady && (
                  <youtube-video
                    src={src}
                    playsinline="true"
                    preload="metadata"
                  />
                )}
                {type === "hls" && mediaReady && (
                  // Without `crossorigin`, browsers block text tracks from other origins.
                  <hlsjs-video
                    crossorigin="anonymous"
                    src={src}
                    playsinline=""
                    preload="metadata"
                  >
                    {trackElements}
                  </hlsjs-video>
                )}
                {type === "file" && (
                  <video src={src} playsInline preload="auto">
                    {trackElements}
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
                    <media-controls-group
                      class={`${baseClass}--controls-start`}
                    >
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
                            <media-text token="captions.title">
                              Choose subtitles
                            </media-text>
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
  }
);

Video.displayName = "Video";

export default Video;
