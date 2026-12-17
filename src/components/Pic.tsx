import Image, { type ImageProps } from "next/image";

/**
 * next/image, except that media uploaded from the panel is served as-is from
 * the Git CDN (already resized in the browser) instead of going through the
 * host's image optimiser.
 */
export function Pic(props: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";
  const external = src.startsWith("http") || src.startsWith("/api/");
  // eslint-disable-next-line jsx-a11y/alt-text -- alt is part of ImageProps
  return <Image {...props} unoptimized={external || props.unoptimized} />;
}
