export type Group = "people" | "sales" | "ops";

export type Solution = {
  title: string;
  summary: string;
  features: string[];
  color: string;
  group: Group;
  /** SVG path data, drawn white on the colour tile */
  icon: string;
};

export const groups: { id: "all" | Group; label: string }[] = [
  { id: "all", label: "All solutions" },
  { id: "people", label: "Team and HR" },
  { id: "sales", label: "Sales and customers" },
  { id: "ops", label: "Accounts and operations" },
];

export const solutions: Solution[] = [
  { title: "Attendance System", summary: "Attendance from every staff phone.", features: ["GPS and selfie check-in", "Shift and late-mark rules", "Monthly report in one tap"], color: "#ff6a3d", group: "people", icon: '<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M4 10h16M9 3v4M15 3v4M9 15l2 2 4-4"/>' },
  { title: "HR and Payroll", summary: "Leave, salary and records in one place.", features: ["Leave requests and approvals", "Salary, PF and ESI calculation", "Salary slips sent on WhatsApp"], color: "#d6202f", group: "people", icon: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><path d="M16 4h5M16 8h5M18 12h3"/>' },
  { title: "CRM", summary: "Every customer and deal in one list.", features: ["Customer history and notes", "Deal stages and team tasks", "Follow-up reminders"], color: "#1e88c9", group: "sales", icon: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>' },
  { title: "Lead Management", summary: "Every lead captured, none forgotten.", features: ["Auto capture from every channel", "Assign leads to your team", "Source report: what brings sales"], color: "#7a4bd1", group: "sales", icon: '<path d="M3 4h18l-7 8v6l-4 2v-8z"/>' },
  { title: "ERP", summary: "Stock, sales and accounts connected.", features: ["Inventory across branches", "Purchase and sales orders", "Owner dashboard on mobile"], color: "#155c3a", group: "ops", icon: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>' },
  { title: "Tally Integration", summary: "Your Tally numbers, anywhere.", features: ["Live sales, dues and stock", "Daily summary on WhatsApp", "Sync with your CRM or ERP"], color: "#2fa35a", group: "ops", icon: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 15l3-3 3 2 4-5"/>' },
  { title: "Task Management", summary: "Track work without calling anyone.", features: ["Assign tasks with due dates", "Daily reminders on WhatsApp", "Progress board for the owner"], color: "#3f51b5", group: "people", icon: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>' },
  { title: "Billing and GST", summary: "Fast GST bills and reminders.", features: ["GST invoices in seconds", "Low-stock alerts", "Automatic payment reminders"], color: "#ffb020", group: "ops", icon: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>' },
  { title: "Automation and AI", summary: "Work that runs on its own.", features: ["Google Sheets automation", "AI assistant for your data", "WhatsApp and email alerts"], color: "#0f8f8a", group: "ops", icon: '<path d="M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5z"/>' },
  { title: "Business Website", summary: "A website that brings enquiries.", features: ["English and Assamese", "WhatsApp and lead form", "Google listing setup"], color: "#e8407a", group: "sales", icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>' },
];

/** Before / after cards in "What changes after the upgrade" */
export const changes: { tag: string; before: string; after: string; color: string }[] = [
  { tag: "Attendance", before: "Paper register, late marks and arguments every month", after: "Phone check-in with location, report in one tap", color: "#ff6a3d" },
  { tag: "HR and Payroll", before: "Salary totalled by hand, slips made one by one", after: "Salary slips ready in minutes, sent on WhatsApp", color: "#d6202f" },
  { tag: "CRM and Leads", before: "Enquiries lost in WhatsApp groups and notebooks", after: "Every lead on one list with a follow-up date", color: "#1e88c9" },
  { tag: "Task Management", before: "Chasing staff on calls to know if work is done", after: "Every task tracked, reminders go out on their own", color: "#3f51b5" },
  { tag: "ERP", before: "Stock, purchase and sales in separate registers", after: "One system the owner checks on the phone", color: "#155c3a" },
  { tag: "Billing and GST", before: "Calling customers one by one for payment", after: "Polite reminders go out on their own", color: "#ffb020" },
  { tag: "Tally", before: "Reports stuck on the office computer", after: "Sales, dues and stock on your phone at 8 AM", color: "#2fa35a" },
  { tag: "Automation and AI", before: "Too many Excel files, nobody knows which is right", after: "One sheet that updates itself", color: "#155c3a" },
  { tag: "AI assistant", before: "Digging through files to answer a simple question", after: 'Ask "How much is pending this month?" and get the answer', color: "#e8407a" },
];

export const steps = [
  { title: "Free business check", text: "We find where your team loses time.", color: "#ff6a3d" },
  { title: "Set up in about two weeks", text: "We connect your data, Tally and WhatsApp.", color: "#1e88c9" },
  { title: "Train, launch, support", text: "We train your team and stay on call.", color: "#2fa35a" },
];

export const businessTypes = ["Shop or retail", "Distributor or wholesale", "Manufacturing", "School or coaching", "Clinic or pharmacy", "CA or tax practice", "Restaurant or hotel", "Office or services", "Other"];
