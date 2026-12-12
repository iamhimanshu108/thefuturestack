/* ================================================================
   PROJECTS: edit this list to update the project cards and pages.
   Each project gets its own page at /projects/<slug>/

   kind    : "real" (live project) | "sample" (client concept)
   status  : "Demo" | "Testing" | "Live"
   demo / live / video : full link (https://...), or "" for "Coming soon"
   pricing : plans; price "" shows "Price on request"
   needs   : what the client has to give us
   ================================================================ */

export type Project = {
  slug: string;
  kind: "real" | "sample";
  color: string;
  title: string;
  description: string;
  tags: string[];
  status: "Demo" | "Testing" | "Live";
  demo: string;
  live: string;
  video: string;
  github?: string;
  features: string[];
  pricing: { name: string; price: string; details: string }[];
  needs: string[];
  time: string;
};

export const projects: Project[] = [
  {
    slug: "automation-router",
    kind: "real",
    color: "#e8407a",
    title: "Multi-Channel Automation Router",
    description: "Trigger-based workflows connecting WhatsApp, Telegram, email, AppSheet and Google Sheets.",
    tags: ["Python", "FastAPI", "Docker"],
    status: "Live",
    demo: "",
    live: "https://www.iamhimanshu.in/automation-router",
    video: "",
    github: "https://github.com/iamhimanshu108/automation-router",
    features: [
      "Triggers from WhatsApp, Telegram, email and forms",
      "Routes each message to the right sheet, app or person",
      "AppSheet and Google Sheets sync",
      "Logs every run so nothing is missed",
      "Runs on a small server with Docker",
    ],
    pricing: [
      { name: "Setup", price: "", details: "One-time setup of your workflows" },
      { name: "Monthly care", price: "", details: "Hosting, monitoring and small changes" },
    ],
    needs: [
      "List of channels you use (WhatsApp, email, Telegram)",
      "Where each type of message should go",
      "Access to your Google Sheets or AppSheet app",
    ],
    time: "1 to 2 weeks",
  },
  {
    slug: "tax-practice-manager",
    kind: "sample",
    color: "#155c3a",
    title: "Tax practice manager",
    description: "Client records, GSTR and ITR deadlines and automatic reminders for a CA or tax office.",
    tags: ["GST", "Reminders", "Staff logins"],
    status: "Demo",
    demo: "",
    live: "",
    video: "",
    features: [
      "Client list with PAN, GSTIN and documents",
      "GSTR and ITR due-date calendar",
      "Automatic WhatsApp and email reminders to clients",
      "Staff logins with task assignment",
      "Fee tracking and pending payment list",
    ],
    pricing: [
      { name: "Starter", price: "", details: "For a small practice, up to 2 staff" },
      { name: "Office", price: "", details: "For a growing office with more staff" },
      { name: "Custom", price: "", details: "Your own forms and reports" },
    ],
    needs: [
      "Client list in Excel (name, PAN, GSTIN, phone)",
      "Staff names and roles",
      "Your fee list and reminder wording",
    ],
    time: "2 to 3 weeks",
  },
  {
    slug: "sales-crm",
    kind: "sample",
    color: "#ff6a3d",
    title: "Sales CRM",
    description: "Website and WhatsApp leads in one pipeline with follow-ups for every salesperson.",
    tags: ["Pipeline", "WhatsApp", "Reports"],
    status: "Demo",
    demo: "",
    live: "",
    video: "",
    features: [
      "Leads from website, WhatsApp and calls in one pipeline",
      "Assign leads to each salesperson",
      "Follow-up reminders and daily task list",
      "Deal stages from new to won",
      "Owner reports: leads, conversions, sources",
    ],
    pricing: [
      { name: "Starter", price: "", details: "Up to 3 users" },
      { name: "Team", price: "", details: "Up to 10 users with reports" },
      { name: "Custom", price: "", details: "Your own stages and integrations" },
    ],
    needs: [
      "Your current lead list (Excel or notebook photos)",
      "Sales team names and phone numbers",
      "How you want leads assigned",
    ],
    time: "2 weeks",
  },
  {
    slug: "tally-dashboard",
    kind: "sample",
    color: "#ffb020",
    title: "Tally to web dashboard",
    description: "Sales, stock and dues from Tally on a live dashboard the owner opens on a phone.",
    tags: ["Tally", "Live sync", "Mobile"],
    status: "Testing",
    demo: "",
    live: "",
    video: "",
    features: [
      "Sales, purchase, stock and dues from Tally",
      "Mobile dashboard for the owner",
      "Daily 8 AM summary on WhatsApp",
      "Party-wise outstanding with reminders",
      "Works with your existing Tally, no change for the accountant",
    ],
    pricing: [
      { name: "Single company", price: "", details: "One Tally company, one dashboard" },
      { name: "Multi company", price: "", details: "Several companies or branches" },
    ],
    needs: [
      "Tally Prime running on an office computer",
      "Internet on that computer",
      "Which reports you check most often",
    ],
    time: "1 to 2 weeks",
  },
  {
    slug: "google-sheets-automation",
    kind: "sample",
    color: "#2fa35a",
    title: "Self-running Google Sheets",
    description: "Order sheets that fill themselves, invoices from a row and a daily summary email.",
    tags: ["Apps Script", "Invoices"],
    status: "Demo",
    demo: "",
    live: "",
    video: "",
    features: [
      "Order form that fills the sheet by itself",
      "Invoice PDF from one row with a click",
      "Daily summary email to the owner",
      "Stock and payment alerts",
      "No new software for your team to learn",
    ],
    pricing: [
      { name: "One workflow", price: "", details: "One sheet automated end to end" },
      { name: "Bundle", price: "", details: "Up to three connected workflows" },
    ],
    needs: ["Your current Google Sheet or Excel file", "Your invoice format", "Who should get the summary"],
    time: "About 1 week",
  },
  {
    slug: "business-website",
    kind: "sample",
    color: "#e8407a",
    title: "Bilingual business website",
    description: "A site in English and Assamese with maps, click-to-call and enquiry capture.",
    tags: ["Bilingual", "SEO", "Maps"],
    status: "Demo",
    demo: "",
    live: "",
    video: "",
    features: [
      "English and Assamese pages",
      "Click-to-call and WhatsApp buttons",
      "Enquiry form sent to your WhatsApp",
      "Google Maps and Google Business listing",
      "Fast on mobile, basic SEO included",
    ],
    pricing: [
      { name: "Basic", price: "", details: "Up to 5 pages" },
      { name: "Business", price: "", details: "More pages, gallery and blog" },
      { name: "Care plan", price: "", details: "Yearly hosting, updates and backups" },
    ],
    needs: [
      "Logo and photos of your shop or work",
      "Business details: address, timings, services",
      "Domain name, or we help you buy one",
    ],
    time: "1 to 2 weeks",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
