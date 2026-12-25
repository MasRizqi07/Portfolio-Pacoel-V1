import { ExternalLink, Github, Instagram, Linkedin, Mail, Twitter, type LucideIcon } from "lucide-react";

const socialIcons: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  email: Mail,
  twitter: Twitter,
  x: Twitter,
  "x / twitter": Twitter,
};

export const getSocialIcon = (label: string): LucideIcon => {
  const normalizedLabel = label.trim().toLowerCase();
  return socialIcons[normalizedLabel] ?? ExternalLink;
};

export const isExternalHttpLink = (href: string): boolean =>
  href.startsWith("https://") || href.startsWith("http://");
