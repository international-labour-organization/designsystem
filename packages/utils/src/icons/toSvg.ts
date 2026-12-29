export type SvgNode = {
  elem: string;
  attrs: Record<string, string | number>;
  content?: SvgNode[];
};

export type SvgAttributes = Record<string, string | number | null | undefined>;

const serialiseAttributes = (attrs: SvgAttributes) =>
  Object.entries(attrs)
    .filter(([, value]) => value !== null && value !== undefined)
    .map(([key, value]) => ` ${key}="${value}"`)
    .join("");

/**
 * Serialise an SVG descriptor (such as an @ilo-org/icons icon) to markup.
 *
 * `customAttrs` are merged onto the root element's attributes. Pass `null` or
 * `undefined` as a value to remove an attribute.
 */
export const toSvg = (
  { elem, attrs, content = [] }: SvgNode,
  customAttrs: SvgAttributes = {}
): string => {
  const attributes = serialiseAttributes({ ...attrs, ...customAttrs });
  const children = content.map((child) => toSvg(child)).join("");
  return `<${elem}${attributes}>${children}</${elem}>`;
};
