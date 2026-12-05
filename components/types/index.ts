import data from "../data/data.json";

export interface LinkType {
  name: string;
  href: string;
}

export interface HeaderData {
  logo_text: string;
  logo: string;
  links: LinkType[];
  button_text: string;
  button_href: string;
  menu_open: string;
  menu_close: string;
}

export interface FooterData {
  logo_text: string;
  logo: string;
  links: LinkType[];
  socials: LinkType[];
  copyright: string;
  powered_by: LinkType;
}

export interface BackToTopData {
  aria_label: string;
}

export interface HeroSlide {
  eyebrow: string;
  title: string;
  button_text: string;
  button_href: string;
  image: string;
  image_alt: string;
}

export interface HeroSectionData {
  id: string;
  autoplay_ms: number;
  prev_aria: string;
  next_aria: string;
  slides: HeroSlide[];
}

export interface ServicesSectionData {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  card_href: string;
  items: { title: string; image: string; image_alt: string }[];
}

export interface AboutSectionData {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  badge_text: string;
  badge_href: string;
  image: string;
  image_alt: string;
  secondary_image: string;
  secondary_image_alt: string;
  points: string[];
}

export interface ProjectsSectionData {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  button_text: string;
  button_href: string;
  prev_aria: string;
  next_aria: string;
  items: { category: string; title: string; image: string; image_alt: string }[];
}

export interface WhySectionData {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  image_alt: string;
  items: { number: string; title: string; text: string }[];
}

export interface TestimonialsSectionData {
  id: string;
  eyebrow: string;
  title: string;
  image: string;
  image_alt: string;
  autoplay_ms: number;
  prev_aria: string;
  next_aria: string;
  items: { quote: string; name: string; role: string }[];
}

export interface ContactSectionData {
  id: string;
  form_eyebrow: string;
  form_title: string;
  name_placeholder: string;
  email_placeholder: string;
  subject_placeholder: string;
  phone_placeholder: string;
  message_placeholder: string;
  submit_text: string;
  reset_text: string;
  success_message: string;
  info_eyebrow: string;
  info_title: string;
  info_text: string;
  phone_label: string;
  phone: string;
  phone_href: string;
  email_label: string;
  email: string;
  email_href: string;
  address_label: string;
  address: string;
}

export const siteJson = data;
export const common = data.common;
export const template = data.categories.Construction.templateComponents["template-1"];
export const pages = template.pages;
export const sections = template.sections;
