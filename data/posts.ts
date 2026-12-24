/* ================================================================
   BLOG: edit this list to add or change articles, newest first.
   Each article gets its own page at /blog/<slug> and is added to
   the sitemap for Google automatically.

   date / updated : YYYY-MM-DD
   sections       : heading (optional), paragraphs, optional list
   related        : slug of a project in data/projects.ts
   ================================================================ */

export type Post = {
  slug: string;
  title: string;
  description: string;
  topic: string;
  color: string;
  date: string;
  updated?: string;
  minutes: number;
  sections: { heading?: string; text: string[]; list?: string[] }[];
  sources?: { label: string; url: string }[];
  related?: string;
};

export const posts: Post[] = [
  {
    slug: "gst-changes-january-2027-tally-checklist",
    title: "GST changes from 1 January 2027: a short checklist for Tally users",
    description: "Self-invoices under reverse charge need an IRN from 1 January 2027 for businesses under e-invoicing, and e-way bill numbers get longer. What to check in Tally.",
    topic: "GST and Tally",
    color: "#ffb020",
    date: "2026-12-24",
    minutes: 3,
    related: "tallydashboard",
    sections: [
      { text: [
        "Two GST changes are due on 1 January 2027. One affects businesses that already make e-invoices. The other affects anyone who moves goods with an e-way bill.",
        "Here is what changes and what to check before the new year.",
      ] },
      { heading: "1. Some self-invoices will need an IRN", text: [
        "When you buy from an unregistered supplier under reverse charge (RCM), or import a service, you make a self-invoice. From 1 January 2027 these self-invoices must be reported on the e-invoice portal and carry an IRN.",
        "This applies to businesses already covered by e-invoicing, which means an annual turnover of ₹5 crore or more. If you are below that limit and do not make e-invoices today, this change does not cover you.",
        "The portal has accepted these invoices on a voluntary basis since 15 December, so you can try one before it becomes compulsory.",
      ] },
      { heading: "2. E-way bill numbers get longer", text: [
        "The e-way bill number is set to go from 12 digits to 14, and the consolidated e-way bill number from 10 digits to 11. The GSTN advisory calls the new format proposed, so check the GST portal for the final word.",
        "The risk is in your own files. An Excel sheet, transport app or billing software that expects exactly 12 digits may reject the new number.",
      ] },
      { heading: "What to check this week", text: ["Go through this list with your accountant:"], list: [
        "Is your turnover above the e-invoicing limit? If yes, list every purchase from unregistered suppliers and every imported service.",
        "Ask your Tally partner whether your version supports IRNs for RCM self-invoices, and update it if needed.",
        "Make self-invoices when the bill arrives, not in one batch at month end.",
        "Look for any sheet or app where the e-way bill number is limited to 12 digits.",
        "Accept both old and new number lengths for a few weeks, because December bills may still be in use.",
      ] },
      { heading: "A note before you act", text: ["This is a plain-language summary, not tax advice. Exemptions exist and rules can be updated, so confirm your own case with your CA."] },
    ],
    sources: [
      { label: "HGM & Co LLP: e-invoicing for RCM self-invoices", url: "https://hgmllp.com/einvoice-rcm/" },
      { label: "TaxGuru: GST update December 2026", url: "https://taxguru.in/goods-and-service-tax/gst-update-december-2026-rcm-invoicing-bill-rules.html" },
      { label: "TaxBotGPT: what changes on 1 January 2027", url: "https://taxbotgpt.ai/insights/what-changes-1-january-2027-gst-e-way-bill-customs" },
    ],
  },
  {
    slug: "how-to-start-using-ai-in-small-business",
    title: "How to start using AI in a small business without spending lakhs",
    description: "Only about 15% of Indian MSMEs use AI. Four practical places to start, a cheap first step for each, and what to avoid.",
    topic: "AI for business",
    color: "#0f8f8a",
    date: "2026-12-24",
    minutes: 4,
    related: "automationrouter",
    sections: [
      { text: [
        "In November 2026 the RBI Governor, Sanjay Malhotra, said that only about 15% of small and mid-sized businesses in India use AI. He named four places where they could begin: digital accounting, inventory, quality control and customer engagement.",
        "That is a useful list, because none of it needs a big project. Here is a small first step for each one.",
      ] },
      { heading: "Accounting: stop typing the same bill twice", text: ["Pick one document you type by hand every day, such as a purchase bill. Tools can now read a photo of the bill and fill in the supplier, date, amount and GST. A person still checks the entry, but checking is faster than typing."] },
      { heading: "Stock: get a warning before you run out", text: ["You do not need a forecast on day one. Start with a sheet that lists current stock and a minimum level for your 20 best-selling items, and an automatic message when one falls below it. Once a few months of clean data exist, AI can suggest how much to order."] },
      { heading: "Quality: take a photo of every problem", text: ["Ask staff to photograph each damaged or returned item and write one line about it. After a month, an AI assistant can group those notes and show which supplier, machine or shift causes the most trouble."] },
      { heading: "Customers: answer the common questions quickly", text: ["Most enquiries repeat: price, timing, location, availability. Write down your ten most common questions with good answers. An assistant can then draft the reply, and your team sends it or takes over when the question is unusual."] },
      { heading: "Three mistakes to avoid", text: ["These cost more time than they save:"], list: [
        "Starting with the tool. Start with the task that wastes the most time each week.",
        "Automating a messy process. If the sheet is wrong today, AI will only make wrong answers faster.",
        "Sharing private data carelessly. Check what a tool stores before you paste customer or salary details into it.",
      ] },
      { heading: "Where to begin on Monday", text: ["Ask your team one question: which job do you repeat every day and dislike the most? Fix that one first, measure the time it saves for two weeks, and only then choose the next."] },
    ],
    sources: [{ label: "InsideAI News: RBI Governor on AI for MSMEs", url: "https://insideai.news/news/ai-in-business/rbi-msme-ai-adoption/16165/" }],
  },
  {
    slug: "excel-to-crm-when-to-switch",
    title: "Excel or CRM? Five signs your business has outgrown the sheet",
    description: "Excel is fine for tracking leads until it isn't. Five signs it is time to move to a CRM, and how to switch without losing your old data.",
    topic: "Sales and CRM",
    color: "#1e88c9",
    date: "2026-12-24",
    minutes: 3,
    related: "lms",
    sections: [
      { text: ["A sheet is a perfectly good place to start tracking leads. It is free, everyone knows it, and one person can keep it tidy. The trouble begins when more people and more enquiries arrive."] },
      { heading: "Five signs it is time", text: ["If two or more of these sound familiar, the sheet is costing you sales:"], list: [
        "Two people called the same customer, or each thought the other had.",
        "Enquiries sit in WhatsApp chats and never reach the sheet.",
        "You ask the team every evening what happened with each lead.",
        "When a salesperson leaves, their customer history leaves too.",
        "You cannot say which source, such as Google, referrals or walk-ins, brings paying customers.",
      ] },
      { heading: "When to stay with Excel", text: ["If one person handles all enquiries and you get only a few each week, keep the sheet. Add two columns, next follow-up date and lead source, and sort by date every morning. That alone fixes most missed follow-ups."] },
      { heading: "How to move without losing anything", text: ["The switch is simpler than most owners expect:"], list: [
        "Clean the sheet first. Remove duplicates and mark dead leads.",
        "Agree on four or five stages, such as New, Contacted, Quoted, Won and Lost.",
        "Import only open leads and current customers. Keep the old file as an archive.",
        "Give each person their own login, and one owner for every lead.",
        "Stop updating the sheet on the day you switch. Running both is how data gets lost.",
      ] },
      { heading: "What to look for in a CRM", text: ["Choose the one your team will open on a phone while standing in the shop. Follow-up reminders, one list of customers and simple logins matter more than a long feature list."] },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const postDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
