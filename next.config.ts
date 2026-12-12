import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "upload.wikimedia.org", pathname: "/wikipedia/commons/**" }],
  },
  // Old project URLs keep working.
  async redirects() {
    return [
      { source: "/", destination: "/home", permanent: true },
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
