export const site = {
  name: "The Future Stack",
  tagline: "AI and automation for businesses in Assam.",
  city: "Guwahati, Assam",
  whatsapp: "916209242248",
  /** Shown instead of the number, which is never printed on the site. */
  whatsappDisplay: "Chat with us on WhatsApp",
  email: "thefuturestacks@gmail.com",
  /**
   * Contact form: Web3Forms access key (web3forms.com). Enquiries are emailed
   * to the address the key was created with. This key is public by design.
   * Leave it empty to fall back to sending the enquiry on WhatsApp.
   */
  web3formsKey: "b8aa32e5-9a89-4e82-9cb0-3a81429ca161",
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

/** Path to a file in /public. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
