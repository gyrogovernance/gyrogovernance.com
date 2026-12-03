import type { ComponentType, SVGProps } from "react";

type MarkComponent = ComponentType<SVGProps<SVGSVGElement>>;

interface SectionHeadingProps {
  /** Outline Heroicon from @heroicons/react/24/outline. */
  icon: MarkComponent;
  children: React.ReactNode;
  /** `center` for panel headings, `start` for headings above a list. */
  align?: "start" | "center";
  /** Heading level. Descends without skipping inside a card. */
  level?: "h3" | "h4" | "h5";
  className?: string;
}

const alignClass = {
  start: "justify-start text-start",
  center: "justify-center text-center",
} as const;

const levelClass = {
  h3: "text-lg sm:text-xl",
  h4: "text-base sm:text-lg",
  h5: "text-sm sm:text-base",
} as const;

/**
 * A heading whose mark is an icon in a reserved box, not an emoji inside the
 * text. The box keeps the title column from shifting between headings that
 * have a mark and headings that do not.
 */
export default function SectionHeading({
  icon: Icon,
  children,
  align = "start",
  level = "h3",
  className = "",
}: SectionHeadingProps) {
  const Tag = level;

  return (
    <Tag
      className={`flex items-center gap-2 font-semibold text-foreground mb-3 sm:mb-4 ${levelClass[level]} ${alignClass[align]} ${className}`}
    >
      <span className="inline-flex w-5 h-5 shrink-0 items-center justify-center text-foreground-tertiary">
        <Icon className="w-5 h-5" />
      </span>
      <span>{children}</span>
    </Tag>
  );
}