/* ================================================================
   PROJECTS: edit this list to update the project cards and pages.
   Each project gets its own page at /projects/<slug>

   kind    : "real" (live project) | "sample" (client concept)
   status  : "Demo" | "Testing" | "Live"
   demo / live / video : full link (https://...), or "" for "Coming soon"
   pricing : plans; price "" shows "Price on request"
   needs   : what the client has to give us
   changes : before / after cards shown on the project page
   logo    : optional app logo in /public/projects (e.g. "/projects/lms.svg")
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
  /** App logo shown on the card and project page, from /public/projects */
  logo?: string;
  features: string[];
  pricing: { name: string; price: string; details: string }[];
  needs: string[];
  time: string;
  /** "What changes after the upgrade" cards on the project page */
  changes: { before: string; after: string }[];
};

export const projects: Project[] = [
  {
    slug: "lms",
    kind: "real",
    color: "#1f7a45",
    title: "Lead Management System",
    description: "A simple CRM for Indian businesses: every lead, every follow-up and every dealer in one place, with team logins.",
    tags: ["CRM", "Follow-ups", "Team logins"],
    status: "Live",
    demo: "",
    live: "https://lms.thefuturestack.in/login",
    video: "",
    logo: "/projects/lms.svg",
    features: [
      "Pipeline board from first call to won deal",
      "Follow-up reminders so no customer is missed",
      "Parties and dealers with their full history",
      "Admin and team user logins with permissions",
      "Sign in with user ID or Google",
      "Works on phone and computer, nothing to install",
    ],
    pricing: [
      { name: "Starter", price: "", details: "Small sales team, ready to use" },
      { name: "Team", price: "", details: "More users, permissions and reports" },
      { name: "Custom", price: "", details: "Your own stages, fields and integrations" },
    ],
    needs: [
      "Your current lead or party list (Excel is fine)",
      "Names of the team members who need a login",
      "Your sales stages, if different from New, Follow-up, Won",
    ],
    time: "Ready now; custom setup in about 1 week",
    changes: [
      { before: "Leads in WhatsApp chats, diaries and Excel files", after: "Every lead on one board, from first call to won deal" },
      { before: "Follow-ups forgotten when the team gets busy", after: "Reminders show who to call today" },
      { before: "Everyone sees everything, or nobody knows who has what", after: "Team logins with the right permissions for each person" },
    ],
  },
  {
    slug: "nyota",
    kind: "real",
    color: "#7A1631",
    title: "Nyota: Indian invitation cards",
    description: "Make wedding, reception, birthday and shraddhanjali invitations in English and Hindi. Free, no login, share by link.",
    tags: ["40 designs", "English and Hindi", "Free"],
    status: "Live",
    demo: "",
    live: "https://nyota.thefuturestack.in/",
    video: "",
    logo: "/projects/nyota.svg",
    features: [
      "40 Indian designs to pick from",
      "Marriage, reception, birthday and shraddhanjali cards",
      "For Hindu, Muslim, Buddhist and Jain families",
      "English and Hindi (हिंदी)",
      "Add names, functions, venue and photos",
      "Share the link on WhatsApp, or download as image or PDF",
    ],
    pricing: [
      { name: "For everyone", price: "Free", details: "Make and share invitations, no login needed" },
      { name: "Custom version", price: "", details: "Your own designs or branding for a shop, printer or event business" },
    ],
    needs: [
      "Nothing to start: just open the site",
      "For a custom version: your designs, logo and occasions",
    ],
    time: "Ready now",
    changes: [
      { before: "Waiting days for a designer or printer to make a card", after: "A ready invitation in a few minutes" },
      { before: "Sending blurry photos of printed cards on WhatsApp", after: "A clean link or PDF that looks good on every phone" },
      { before: "Paying for apps or signing up to make one card", after: "Free, with no login" },
    ],
  },
  {
    slug: "hrpayroll",
    kind: "real",
    color: "#0b5cd6",
    title: "HR and Payroll",
    description: "From punch in to payday: staff mark attendance on their phone, HR approves leave and the salary slip adds itself up.",
    tags: ["Attendance", "Leave", "Payroll"],
    status: "Live",
    demo: "https://hr.thefuturestack.in/",
    live: "https://hr.thefuturestack.in/login",
    video: "",
    logo: "/projects/hr.svg",
    features: [
      "Punch in and out from the phone, with location and breaks",
      "Reminder to fix a missed punch out",
      "Leave requests checked against balance and monthly limit",
      "Salary from hours worked: half days, unpaid leave, overtime, fines and advances",
      "Finalize the month and PDF salary slips are ready",
      "Daily report, monthly sheet and slips in Excel and PDF",
      "Employees see only their own records; salaries stay with the admin",
    ],
    pricing: [
      { name: "Small team", price: "", details: "Attendance, leave and payroll, ready to use" },
      { name: "Business", price: "", details: "More staff, branches and HR access" },
      { name: "Custom", price: "", details: "Your own shifts, salary rules and reports" },
    ],
    needs: [
      "Staff list with salary details (Excel is fine)",
      "Shift timings, leave rules and holidays",
      "Who should get admin and HR logins",
    ],
    time: "Ready now; custom setup in about 1 week",
    changes: [
      { before: "Attendance written in a register", after: "Staff punch in on their phone with location" },
      { before: "Salary totalled by hand at month end", after: "Salary worked out from hours, leave and overtime" },
      { before: "Leave asked on calls and forgotten", after: "Leave requests with balance checks, approved by HR" },
    ],
  },
  {
    slug: "automationrouter",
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
    changes: [
      { before: "Messages from WhatsApp, email and forms checked one by one", after: "Each message reaches the right sheet, app or person on its own" },
      { before: "Too many Excel files, nobody knows which is right", after: "One sheet that updates itself" },
      { before: "Digging through files to answer a simple question", after: 'Ask "How much is pending this month?" and get the answer' },
    ],
  },
  {
    slug: "taxmanager",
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
    changes: [
      { before: "GSTR and ITR deadlines tracked in a diary", after: "Every client's due date on one calendar" },
      { before: "Calling clients one by one for documents", after: "Reminders go out on WhatsApp and email on their own" },
      { before: "Nobody knows which fees are still pending", after: "Pending fee list in one tap" },
    ],
  },
  {
    slug: "salescrm",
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
    changes: [
      { before: "Enquiries lost in WhatsApp groups and notebooks", after: "Every lead on one list with a follow-up date" },
      { before: "Chasing salespeople on calls to know what happened", after: "Every follow-up tracked, reminders go out on their own" },
      { before: "No idea which source brings sales", after: "Owner report shows leads, conversions and sources" },
    ],
  },
  {
    slug: "tallydashboard",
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
    changes: [
      { before: "Reports stuck on the office computer", after: "Sales, dues and stock on your phone at 8 AM" },
      { before: "Stock, purchase and sales in separate registers", after: "One dashboard the owner checks on the phone" },
      { before: "Calling customers one by one for payment", after: "Polite payment reminders go out on their own" },
    ],
  },
  {
    slug: "sheetsautomation",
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
    changes: [
      { before: "Orders copied into the sheet by hand every evening", after: "The order form fills the sheet by itself" },
      { before: "Invoices typed one by one", after: "Invoice PDF from one row with a click" },
      { before: "Asking staff for today's numbers", after: "A summary email reaches you every day" },
    ],
  },
  {
    slug: "businesswebsite",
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
    changes: [
      { before: "Customers can't find you on Google", after: "Your business shows on Google Maps with a call button" },
      { before: "Enquiries only when people walk in", after: "Enquiries reach your WhatsApp from the website" },
      { before: "No website, or one only in English", after: "A fast site in English and Assamese" },
    ],
  },
  {
    slug: "attendance",
    kind: "sample",
    color: "#ff6a3d",
    title: "Staff attendance app",
    description: "Staff check in from their phone with location and selfie; the owner gets the monthly report in one tap.",
    tags: ["GPS check-in", "Shifts", "Reports"],
    status: "Demo",
    demo: "",
    live: "",
    video: "",
    features: [
      "Check-in from the phone with GPS and selfie",
      "Shift timings, late marks and half days",
      "Leave and holiday calendar",
      "Live view of who is in today",
      "Monthly attendance report in one tap",
    ],
    pricing: [
      { name: "Small team", price: "", details: "Up to 15 staff" },
      { name: "Business", price: "", details: "More staff and branches" },
    ],
    needs: ["Staff list with phone numbers", "Shift timings and late-mark rules", "Office or site locations"],
    time: "About 1 week",
    changes: [
      { before: "Paper register, late marks and arguments every month", after: "Phone check-in with location, report in one tap" },
      { before: "No way to know who reached the site on time", after: "Live view of who is in, with time and location" },
      { before: "Counting days by hand for the monthly report", after: "Monthly report ready in one tap" },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
