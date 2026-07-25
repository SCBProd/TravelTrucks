import type { SVGProps } from "react";

export const ICON_NAMES = [
  "TravelTrucks",
  "bibika",
  "peredacha",
  "Rating",
  "Rating1",
  "Icons",
  "map",
  "X",
  "err",
] as const;

export type IconName = (typeof ICON_NAMES)[number];

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number | string;
  title?: string;
};

export function Icon({
  name,
  size = 24,
  title,
  className,
  ...props
}: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden={!title}
      aria-label={title}
      role={title ? "img" : undefined}
      {...props}
    >
      {title && <title>{title}</title>}

      <use href={`/image/sprite.svg#${name}`} />
    </svg>
  );
}