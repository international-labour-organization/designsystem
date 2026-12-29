import { forwardRef, Suspense, useImperativeHandle, useRef } from "react";
import classNames from "classnames";
import {
  CaptionsButton,
  CaptionsRadioGroup,
  Container,
  Controls,
  createPlayer,
  ErrorDialog,
  FullscreenButton,
  Gesture,
  Hotkey,
  I18nProvider,
  Menu,
  MuteButton,
  PlayButton,
  Poster,
  StatusAnnouncer,
  Text,
  Time,
  TimeSlider,
  VolumePopover,
  VolumeSlider,
} from "@videojs/react";
import { Video as FileVideo, videoFeatures } from "@videojs/react/video";
import {
  ClosedCaptions24,
  Fullscreen24,
  Pause24,
  Reduce24,
  SoundOff24,
  SoundOn24,
  TriangleRight24,
} from "@ilo-org/icons-react";
import { VideoProps } from "./Video.props";
import {
  gestures,
  hotkeys,
  LazyHlsVideo,
  LazyYouTubeVideo,
  registerVideoI18n,
} from "./utils";

registerVideoI18n();

const { Player, usePlayer } = createPlayer({
  features: videoFeatures,
  displayName: "VideoPlayer",
});

const baseClass = "ilo--video";

/**
 * TODO: Use types from the Video.js after upgrading to TypeScript 5+
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlayerStore = any;

/**
 * Forwards the player's store to the ref. Has to be a component of its own since
 * the store is only available inside `Player`.
 */
const PlayerHandle = forwardRef<PlayerStore>((_, ref) => {
  const store = usePlayer();
  useImperativeHandle(ref, () => store, [store]);
  return null;
});

PlayerHandle.displayName = "PlayerHandle";

/**
 * The forwarded ref is the player's store; use it to control the player
 * (e.g. `ref.current?.play()`).
 * https://videojs.org/docs/framework/react/reference/api/player-store
 */
const Video = forwardRef<PlayerStore, VideoProps>(
  (
    { src, type = "file", className, caption, theme, poster, tracks, lang },
    ref
  ) => {
    // The player inherits its language from this element's ancestors.
    const langRootRef = useRef<HTMLDivElement>(null);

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
        <div className={`${baseClass}--wrapper`} ref={langRootRef}>
          <I18nProvider locale={lang} langRootRef={langRootRef}>
            <Player poster={poster?.src}>
              <PlayerHandle ref={ref} />
              <div
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "16 / 9",
                }}
              >
                <Container className={`${baseClass}--player`}>
                  {type === "youtube" && (
                    <Suspense fallback={null}>
                      <LazyYouTubeVideo
                        src={src}
                        playsInline
                        preload="metadata"
                      />
                    </Suspense>
                  )}
                  {type === "hls" && (
                    <Suspense fallback={null}>
                      {/* Without `crossOrigin`, browsers block text tracks from other origins. */}
                      <LazyHlsVideo
                        className={`${baseClass}--hls`}
                        crossOrigin="anonymous"
                        src={src}
                        playsInline
                        preload="metadata"
                        fallback={null}
                      >
                        {trackElements}
                      </LazyHlsVideo>
                    </Suspense>
                  )}
                  {type === "file" && (
                    <FileVideo
                      src={src}
                      playsInline
                      preload="auto"
                      fallback={null}
                    >
                      {trackElements}
                    </FileVideo>
                  )}

                  <Poster.Root className={`${baseClass}--poster`}>
                    <Poster.Image
                      alt=""
                      decoding="async"
                      className={`${baseClass}--poster-image`}
                    />
                  </Poster.Root>

                  <ErrorDialog.Root>
                    <ErrorDialog.Backdrop
                      className={`${baseClass}--dialog-backdrop`}
                    />
                    <ErrorDialog.Popup className={`${baseClass}--dialog`}>
                      <ErrorDialog.Title
                        className={`${baseClass}--dialog-title`}
                      />
                      <ErrorDialog.Description
                        className={`${baseClass}--dialog-description`}
                      />
                      <ErrorDialog.Close
                        className={`${baseClass}--button ${baseClass}--button__dialog-close`}
                      />
                    </ErrorDialog.Popup>
                  </ErrorDialog.Root>

                  <Controls.Root>
                    <Controls.Content className={`${baseClass}--controls`}>
                      {/* Initial and ended state */}
                      <Controls.Group
                        className={`${baseClass}--controls-start`}
                      >
                        <PlayButton
                          className={`${baseClass}--button ${baseClass}--button__large`}
                        >
                          <TriangleRight24
                            className={`${baseClass}--icon ${baseClass}--icon__large`}
                          />
                        </PlayButton>
                        <Time.Value
                          type="duration"
                          className={`${baseClass}--duration`}
                        />
                      </Controls.Group>

                      {/* Playing state */}
                      <Controls.Group className={`${baseClass}--controls-bar`}>
                        <PlayButton
                          className={`${baseClass}--button ${baseClass}--button__play`}
                        >
                          <TriangleRight24
                            className={`${baseClass}--icon ${baseClass}--icon__play`}
                          />
                          <Pause24
                            className={`${baseClass}--icon ${baseClass}--icon__pause`}
                          />
                        </PlayButton>

                        <div className={`${baseClass}--progress`}>
                          <TimeSlider.Root
                            className={`${baseClass}--time-slider`}
                          >
                            <TimeSlider.Track
                              className={`${baseClass}--time-slider-track`}
                            >
                              <TimeSlider.Buffer
                                className={`${baseClass}--time-slider-buffer`}
                              />
                              <TimeSlider.Fill
                                className={`${baseClass}--time-slider-fill`}
                              />
                            </TimeSlider.Track>
                            <TimeSlider.Thumb
                              className={`${baseClass}--time-slider-thumb`}
                            />
                            <TimeSlider.Preview
                              className={`${baseClass}--time-slider-preview`}
                            >
                              <TimeSlider.Value
                                type="pointer"
                                className={`${baseClass}--time-slider-value`}
                              />
                            </TimeSlider.Preview>
                          </TimeSlider.Root>
                        </div>

                        <Menu.Root side="top" align="center">
                          <CaptionsRadioGroup.Root>
                            <Menu.Trigger
                              render={
                                <CaptionsButton
                                  className={`${baseClass}--button ${baseClass}--button__captions`}
                                >
                                  <ClosedCaptions24
                                    className={`${baseClass}--icon`}
                                  />
                                </CaptionsButton>
                              }
                            />
                            <Menu.Popup
                              className={`${baseClass}--popup ${baseClass}--captions-menu`}
                            >
                              <Menu.Content
                                className={`${baseClass}--captions-menu-content`}
                              >
                                <div
                                  className={`${baseClass}--captions-menu-title`}
                                  aria-hidden="true"
                                >
                                  <Text token="captions.title">
                                    Choose subtitles
                                  </Text>
                                </div>
                                <CaptionsRadioGroup.Options
                                  className={`${baseClass}--captions-menu-group`}
                                  renderItem={(props, item) => (
                                    <Menu.RadioItem
                                      {...props}
                                      className={`${baseClass}--captions-menu-item`}
                                    >
                                      <span
                                        className={`${baseClass}--captions-menu-radio`}
                                        aria-hidden="true"
                                      />
                                      <span
                                        className={`${baseClass}--captions-menu-label`}
                                      >
                                        {item.label}
                                      </span>
                                    </Menu.RadioItem>
                                  )}
                                />
                              </Menu.Content>
                            </Menu.Popup>
                          </CaptionsRadioGroup.Root>
                        </Menu.Root>

                        <VolumePopover.Root
                          openOnHover
                          delay={0}
                          closeDelay={150}
                          side="top"
                        >
                          <VolumePopover.Trigger
                            render={
                              <MuteButton
                                className={`${baseClass}--button ${baseClass}--button__mute`}
                              >
                                <SoundOff24
                                  className={`${baseClass}--icon ${baseClass}--icon__volume-off`}
                                />
                                <SoundOn24
                                  className={`${baseClass}--icon ${baseClass}--icon__volume-on`}
                                />
                              </MuteButton>
                            }
                          />
                          <VolumePopover.Popup
                            className={`${baseClass}--popup ${baseClass}--volume-popover`}
                          >
                            <VolumeSlider.Root
                              orientation="vertical"
                              thumbAlignment="edge"
                              className={`${baseClass}--volume-slider`}
                            >
                              <VolumeSlider.Track
                                className={`${baseClass}--volume-slider-track`}
                              >
                                <VolumeSlider.Fill
                                  className={`${baseClass}--volume-slider-fill`}
                                />
                              </VolumeSlider.Track>
                              <VolumeSlider.Thumb
                                className={`${baseClass}--volume-slider-thumb`}
                              />
                            </VolumeSlider.Root>
                          </VolumePopover.Popup>
                        </VolumePopover.Root>

                        <FullscreenButton
                          className={`${baseClass}--button ${baseClass}--button__fullscreen`}
                        >
                          <Fullscreen24
                            className={`${baseClass}--icon ${baseClass}--icon__fullscreen-enter`}
                          />
                          <Reduce24
                            className={`${baseClass}--icon ${baseClass}--icon__fullscreen-exit`}
                          />
                        </FullscreenButton>
                      </Controls.Group>
                    </Controls.Content>
                  </Controls.Root>

                  {hotkeys.map((hotkey) => (
                    <Hotkey key={hotkey.keys} {...hotkey} />
                  ))}
                  {gestures.map((gesture) => (
                    <Gesture
                      key={`${gesture.type}-${gesture.action}`}
                      {...gesture}
                    />
                  ))}

                  <StatusAnnouncer
                    className={`${baseClass}--status-announcer`}
                  />
                </Container>
              </div>
            </Player>
          </I18nProvider>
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
