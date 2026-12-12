export const site = {
  name: "The Future Stack",
  tagline: "AI and automation for businesses in Assam.",
  city: "Guwahati, Assam",
  whatsapp: "916209242248",
  whatsappDisplay: "+91 62092 42248",
  email: "thefuturestacks@gmail.com",
  // Vercel sets VERCEL_PROJECT_PRODUCTION_URL automatically. Replace with your own domain later.
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
};

export const wa = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Path to a file in /public. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
