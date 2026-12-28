import { forwardRef } from "react";
import classNames from "classnames";
import useGlobalSettings from "../../hooks/useGlobalSettings";
import { ThemeTypes } from "../../types";

export interface BlockquoteProps {
  /**
   * The quote text
   */
  quote: string;

  /**
   * The citation for the quote
   */
  cite: string;

  /**
   * The theme of the blockquote. Use `dark` on dark backgrounds.
   */
  theme?: ThemeTypes;
}

const Blockquote = forwardRef<HTMLQuoteElement, BlockquoteProps>(
  ({ quote, cite, theme = "light" }, ref) => {
    const { prefix } = useGlobalSettings();
    const baseClass = `${prefix}--blockquote`;
    const blockquoteClasses = classNames(
      baseClass,
      `${baseClass}__theme__${theme}`
    );

    return (
      <blockquote ref={ref} className={blockquoteClasses}>
        <p>{quote}</p>
        <cite>{cite}</cite>
      </blockquote>
    );
  }
);

export { Blockquote };
