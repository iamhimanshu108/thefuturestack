import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Web3Forms key comes from the Vercel env var WEB3_FORM and is built into
  // the page (the contact form posts from the browser, as Web3Forms requires).
  env: { NEXT_PUBLIC_WEB3FORMS_KEY: process.env.WEB3_FORM ?? process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "" },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  // Old project URLs keep working.
  async redirects() {
    return [
      // Single-page site: old section pages jump to their section.
      { source: "/home", destination: "/", permanent: false },
      { source: "/solutions", destination: "/#solutions", permanent: false },
      { source: "/projects", destination: "/#projects", permanent: false },
      { source: "/testimonials", destination: "/#testimonials", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/projects/attendance", destination: "/projects/hrpayroll", permanent: true },
      { source: "/projects/automation-router", destination: "/projects/automationrouter", permanent: true },
      { source: "/projects/tax-practice-manager", destination: "/projects/taxmanager", permanent: true },
      { source: "/projects/sales-crm", destination: "/projects/salescrm", permanent: true },
      { source: "/projects/tally-dashboard", destination: "/projects/tallydashboard", permanent: true },
      { source: "/projects/google-sheets-automation", destination: "/projects/sheetsautomation", permanent: true },
      { source: "/projects/business-website", destination: "/projects/businesswebsite", permanent: true },
    ];
  },
};

export default nextConfig;
