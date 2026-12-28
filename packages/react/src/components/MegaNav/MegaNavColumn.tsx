import classNames from "classnames";

import { MegaNavColumnProps } from "./MegaNav.props";

const MegaNavColumn = ({ className, children }: MegaNavColumnProps) => (
  <div className={classNames("ilo--mega-nav-column", className)}>
    {children}
  </div>
);

export { MegaNavColumn };
