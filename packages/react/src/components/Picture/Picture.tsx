import { forwardRef } from "react";
import classNames from "classnames";

export type PictureURl = {
  src: string;
  breakpoint: number;
};

export type PictureProps = {
  /**
   * Image object containing URLs for different breakpoints.
   * Breakpoints should go from largest min-width to smallest.
   * Fallback image should come last.
   */
  url: PictureURl[] | string;
  alt?: string;
  loading?: "eager" | "lazy";

  /**
   * Optional class name to be applied to the picture element.
   */
  className?: string;
};

const Picture = forwardRef<HTMLPictureElement, PictureProps>(
  ({ className, url, loading, alt }, ref) => {
    const baseClass = "ilo--picture";
    const pictureClasses = classNames(baseClass, className);

    // The last entry is the fallback, every entry before it is a source
    const sources = Array.isArray(url) ? url.slice(0, -1) : [];
    const fallbackSrc = Array.isArray(url) ? url[url.length - 1]?.src : url;

    return (
      <picture className={pictureClasses} ref={ref}>
        {sources.map((img, index) => (
          <source
            key={index}
            srcSet={img.src}
            media={
              img.breakpoint
                ? /^\d+$/.test(img.breakpoint.toString())
                  ? `(min-width: ${img.breakpoint}px)`
                  : img.breakpoint.toString()
                : undefined
            }
          />
        ))}
        <img
          className={`${baseClass}--img`}
          src={fallbackSrc}
          alt={alt}
          loading={loading}
        />
      </picture>
    );
  }
);

export { Picture };
