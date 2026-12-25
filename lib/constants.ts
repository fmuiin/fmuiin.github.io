import type { NavItem, SocialLink } from "@/types";
import { notesConfigured } from "@/lib/notes-config";

export const siteConfig = {
  name: "Fathul Muiin",
  title: "Fathul Muiin - Full-Stack and Applied AI Engineer",
  description:
    "Fathul Muiin. Senior full-stack engineer and solution architect in Jakarta, building AI and business software that teams use in production.",
  url: "https://fmuiin.github.io",
  github: "https://github.com/fmuiin",
  linkedin: "https://www.linkedin.com/in/fmuiin14/",
  email: "fmuiin14@gmail.com",
  githubUsername: "fmuiin",
  repoUrl: "https://github.com/fmuiin/fmuiin.github.io",
};

export const navItems: NavItem[] = [
  { label: "Works", href: "/works" },
  { label: "Posts", href: "/posts" },
  { label: "Yapping", href: "/yapping" },
  { label: "About", href: "/about" },
];

// Personal tools, linked from the footer
export const toolItems: NavItem[] = [
  { label: "Invoice", href: "/invoice" },
  // Only shown once Supabase is configured (see README)
  ...(notesConfigured ? [{ label: "Notes", href: "/notes" }] : []),
];

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/fmuiin",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/fmuiin14/",
    icon: "linkedin",
  },
  {
    name: "Email",
    url: "mailto:fmuiin14@gmail.com",
    icon: "mail",
  },
];
