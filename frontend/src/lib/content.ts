export type CmsValue = string | number | boolean | null | CmsValue[] | CmsObject;
export type CmsObject = { [key: string]: CmsValue };

export type CmsSection = CmsObject & {
  __component: string;
};

export type SitePage = {
  title: string;
  slug: string;
  eyebrow?: string;
  description?: string;
  seoTitle?: string;
  seoDescription?: string;
  showFooterCta?: boolean;
  sections: CmsSection[];
};

export type SiteArticle = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  coverUrl?: string;
  cover?: CmsObject | null;
  author?: string;
  readTime?: string;
  seoTitle?: string;
  seoDescription?: string;
  publishedAt?: string;
};

export type SiteSettings = {
  brandName: string;
  brandDescriptor: string;
  footerDescription: string;
  footerSlogan: string;
  phoneNumber: string;
  phoneLabel: string;
  phoneActionLabel: string;
  bookingLabel: string;
  consentText: string;
  footerCtaEyebrow: string;
  footerCtaTitle: string;
  footerCtaDescription: string;
  footerCtaButtonLabel: string;
  navigation: { label: string; url: string }[];
  footerLinks: { label: string; url: string }[];
  socialLinks: { label: string; url: string; icon: string }[];
  estimatePrivacyText: string;
  bookingPrivacyText: string;
  copyrightText: string;
  primaryColor: string;
};
