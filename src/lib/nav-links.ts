import type { NavLink } from "./site-types";

/**
 * Primary site navigation.
 * Kept separate from site-data.ts so nav updates can ship without rewriting the large content file.
 */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events" },
  { label: "Our Impact", href: "/impact" },
  { label: "Executive Board", href: "/board" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];
