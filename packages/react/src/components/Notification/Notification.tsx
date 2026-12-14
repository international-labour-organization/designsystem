import { forwardRef, ReactNode, useState } from "react";
import classNames from "classnames";
import { Button } from "../Button";
import { NotificationPlacement, NotificationTypes } from "../../types";

export type NotificationProps = {
  /**
   * Specify an optional className to be added to your Notification component.
   */
  className?: string;

  /**
   * Specify the label for the close button
   */
  closelabel?: string;

  /**
   * Specify a message, or a list of messages. One renders as a paragraph, several as a list.
   * Messages can hold markup, such as a link
   */
  message: ReactNode | ReactNode[];

  /**
   * Specify the settings for an option CTA
   */
  cta?: {
    /**
     * Specify the label of the CTA
     */
    label: string;

    /**
     * Specify the url of the CTA
     */
    url: string;
  };

  /**
   * Specify the headline
   */
  headline?: Required<string>;

  /**
   * Specify whether the notification is inline in the DOM or absolutely-positioned at a higher z-index
   */
  placement?: NotificationPlacement;

  /**
   * Specify an optional timestamp
   */
  timestamp?: {
    /**
     * Specify the human-readable time
     */
    human: string;

    /**
     * Specify the UNIX timestamp
     */
    unix: string;
  };

  /**
   * Specify the icon for the Notification
   */
  type?: NotificationTypes;
};

const Notification = forwardRef<HTMLDivElement, NotificationProps>(
  (
    {
      className,
      closelabel = "Close",
      message,
      cta,
      headline,
      placement,
      timestamp,
      type,
    },
    ref
  ) => {
    const [display, setDisplay] = useState(true);
    const messageList = [message].flat().filter(Boolean);

    const baseClass = "ilo--notification";
    const notificationClasses = classNames(baseClass, className, {
      [`${baseClass}--${placement}`]: placement,
      [`icon icon--${type}`]: type,
    });

    return (
      <>
        {display && (
          <div
            className={notificationClasses}
            role="status"
            aria-live="polite"
            aria-relevant="additions"
            ref={ref}
          >
            <div className={`${baseClass}--content`}>
              <h2 className={`${baseClass}--headline`}>{headline}</h2>
              {messageList.length === 1 && (
                <p className={`${baseClass}--copy`}>{messageList[0]}</p>
              )}
              {messageList.length > 1 && (
                <ul className={`${baseClass}--messages`}>
                  {messageList.map((item, index) => (
                    <li key={index} className={`${baseClass}--message`}>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {timestamp && (
                <time
                  className={`${baseClass}--date`}
                  dateTime={timestamp.unix}
                >
                  {timestamp.human}
                </time>
              )}
              {cta && (
                <Button
                  className={`${baseClass}--cta`}
                  type="secondary"
                  size="small"
                  link={{
                    url: cta.url,
                    label: cta.label,
                  }}
                />
              )}
            </div>
            <Button
              className={`${baseClass}--close`}
              onClick={() => setDisplay(false)}
              type="secondary"
              size="small"
              icononly={true}
              icon={{ name: "close" }}
            >
              <span>{closelabel}</span>
            </Button>
          </div>
        )}
      </>
    );
  }
);

export { Notification };
