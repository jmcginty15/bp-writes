export type NavItem =
  | { kind: "path"; label: string; to: string }
  | { kind: "external"; label: string; href: string };

export const primaryNav: NavItem[] = [
  { kind: "path", label: "Books", to: "/#books" },
  { kind: "path", label: "About", to: "/#about" },
  {
    kind: "external",
    label: "B. P. Writes",
    href: "https://bpwrites.substack.com/",
  },
  {
    kind: "external",
    label: "Podcast",
    href: "https://thefrankandbradyshow.substack.com/",
  },
];
