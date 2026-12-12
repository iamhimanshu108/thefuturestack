export const site = {
  name: "The Future Stack",
  tagline: "AI and automation for businesses in Assam.",
  city: "Guwahati, Assam",
  whatsapp: "916209242248",
  whatsappDisplay: "+91 62092 42248",
  email: "thefuturestacks@gmail.com",
  url: "https://iamhimanshu108.github.io/thefuturestack",
};

export const wa = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Prefix a file in /public with the base path (needed on GitHub Pages). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
