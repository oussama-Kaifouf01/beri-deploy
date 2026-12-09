import type { CSSProperties, ElementType, MouseEvent, ReactNode } from "react";

export type PillNavItem = {
  label: string;
  href?: string;
  icon?: ReactNode;
  ariaLabel?: string;
};

export type PillNavProps = {
  items?: PillNavItem[];
  activeHref?: string;
  defaultActiveIndex?: number;
  onItemClick?: (item: PillNavItem, index: number, event: MouseEvent<HTMLElement>) => void;
  linkComponent?: ElementType;
  theme?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  surface?: "glass" | "solid" | "none";
  itemStyle?: "pill" | "plain";
  hoverEffect?: "fill" | "glide" | "none";
  indicator?: "dot" | "pill" | "none";
  highlightColor?: string;
  highlightTextColor?: string;
  barColor?: string;
  textColor?: string;
  bounce?: number;
  stretch?: number;
  intro?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
};

export default function PillNav(props: PillNavProps): ReactNode;
