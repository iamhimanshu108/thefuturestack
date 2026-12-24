import type { Metadata } from "next";

export const site = {
  name: "The Future Stack",
  tagline: "AI and automation for businesses in Assam.",
  /** Shown under the title in Google results. */
  description:
    "The Future Stack helps businesses grow with AI and technology: CRM, HR and payroll, attendance, ERP, Tally integration, GST billing, automation and websites.",
  city: "Guwahati, Assam",
  whatsapp: "916209242248",
  /** Shown instead of the number, which is never printed on the site. */
  whatsappDisplay: "Chat with us on WhatsApp",
  email: "thefuturestacks@gmail.com",
  /** Contact form: Web3Forms access key, set in Vercel as the env var WEB3_FORM. */
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
  /** Social pages. Leave a link empty ("") to hide that icon. */
  socials: {
    linkedin: "https://www.linkedin.com/company/thefuturestacks",
    instagram: "https://www.instagram.com/thefuturestack.in/",
    substack: "https://substack.com/@thefuturestackdotin",
    medium: "https://thefuturestack.medium.com/",
  },
  url: process.env.NODE_ENV === "production" ? "https://thefuturestack.in" : "http://localhost:3000",
};

export const wa = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Title, description, canonical address and share card for one page. */
export const pageMeta = ({ title, description, path, article }: {
  title: string | { absolute: string };
  description: string;
  path: string;
  article?: { published: string; modified: string };
}): Metadata => {
  const images = [{ url: "/og.png", width: 1200, height: 630, alt: site.name }];
  const shareTitle = typeof title === "string" ? title : title.absolute;
  const card = { title: shareTitle, description, url: path, siteName: site.name, locale: "en_IN", images };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: article ? { ...card, type: "article", publishedTime: article.published, modifiedTime: article.modified } : { ...card, type: "website" },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
};
