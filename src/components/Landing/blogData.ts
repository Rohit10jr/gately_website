import blogHandshake from "@/assets/images/blog_Handshake.jpg";
import blogKiosk from "@/assets/images/blog_Kiosk.jpg";
import blogEntrance from "@/assets/images/blog_EntranceSketch.jpg";

interface BlogContentBlock {
  type: "paragraph" | "heading" | "list";
  text?: string;
  items?: string[];
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  description: string;
  date: string;
  datetime: string;
  image: string;
  category: { title: string };
  author: { name: string; role: string; imageUrl: string };
  content: BlogContentBlock[];
}

const authorGately = {
  name: "Gately Team",
  role: "Product Team",
  imageUrl:
    "https://ui-avatars.com/api/?name=Gately+Team&background=10b981&color=fff",
};

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "digital-vs-paper-visitor-management",
    title: "Why Digital Visitor Management is Better than Paper Logs",
    description:
      "Discover how switching from manual logbooks to digital visitor management improves security, efficiency, and visitor experience.",
    date: "Jan 10, 2026",
    datetime: "2026-01-10",
    image: blogHandshake,
    category: { title: "Comparison" },
    author: authorGately,
    content: [
      {
        type: "paragraph",
        text: "For decades, the humble paper logbook sat on front desks across offices, schools, hospitals, and warehouses. A visitor signs in, scrawls a name and time, and walks through. Simple — but dangerously inadequate for modern workplaces.",
      },
      {
        type: "heading",
        text: "The Problems with Paper Logs",
      },
      {
        type: "paragraph",
        text: "Paper-based visitor registers might seem harmless, but they come with a range of serious drawbacks that grow more costly as your organisation scales.",
      },
      {
        type: "list",
        items: [
          "Security gaps — anyone walking past can read previous visitor entries, exposing names, companies, and contact details.",
          "No real-time visibility — there's no way to know instantly who is currently on-site without physically checking the book.",
          "Difficult to audit — searching for a visitor from three months ago means flipping through dozens of pages.",
          "Data loss risk — a single spilled coffee or misplaced binder can destroy months of records.",
          "No host notifications — visitors must wait at reception while staff manually locate and alert the host.",
          "Not GDPR-compliant — visible personal data on shared logbooks violates data protection requirements in many jurisdictions.",
        ],
      },
      {
        type: "heading",
        text: "What Digital Visitor Management Delivers",
      },
      {
        type: "paragraph",
        text: "A modern visitor management system replaces all of that friction with a streamlined, automated, and secure process from the moment a visitor arrives.",
      },
      {
        type: "list",
        items: [
          "Instant host notifications via email, SMS, or Slack the moment a visitor checks in.",
          "Searchable visitor history — find any visitor record in seconds, with filters by date, host, or company.",
          "Privacy by design — visitor data is only visible to authorised staff, not every person walking past the desk.",
          "Real-time occupancy dashboard — see exactly who is on-site at any given moment.",
          "Pre-registration support — invite visitors in advance so check-in takes seconds, not minutes.",
          "Digital NDA and agreement signing — capture consent electronically with a full audit trail.",
          "Automated data retention — visitor records can be automatically deleted after a configurable period, keeping you compliant.",
        ],
      },
      {
        type: "heading",
        text: "The Business Case for Going Digital",
      },
      {
        type: "paragraph",
        text: "Beyond the operational improvements, switching to a digital system has a measurable impact on your bottom line. Reception staff reclaim hours every week that were previously spent on manual data entry and host-chasing. Liability exposure is reduced when you can demonstrate a complete, tamper-proof record of every visitor. And in the event of an emergency, having an instant digital roll call is the difference between a controlled evacuation and chaos.",
      },
      {
        type: "paragraph",
        text: "Visitors also notice. Arriving at a business and being greeted by a sleek self-service kiosk — rather than a scruffy logbook — signals that your organisation takes professionalism and security seriously.",
      },
      {
        type: "heading",
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "Paper logbooks had their time, but that time has passed. A digital visitor management system is no longer a luxury reserved for large enterprises — it's an accessible, affordable upgrade that pays for itself in security, efficiency, and professional credibility. If your front desk still runs on paper, there's no better moment to change that.",
      },
    ],
  },
  {
    id: 2,
    slug: "speed-up-visitor-checkins",
    title: "How to Speed Up Visitor Check-ins with Smart Systems",
    description:
      "Learn how QR codes, self-service kiosks, and automated workflows reduce wait times and streamline front desk operations.",
    date: "Jan 18, 2026",
    datetime: "2026-01-18",
    image: blogKiosk,
    category: { title: "Guide" },
    author: authorGately,
    content: [
      {
        type: "paragraph",
        text: "First impressions matter. When a visitor walks into your office and is greeted by a long wait at reception — a distracted staff member juggling calls, a clipboard being passed around — the message is clear: we weren't ready for you. That initial friction sets the tone for every interaction that follows.",
      },
      {
        type: "heading",
        text: "Why Reception Bottlenecks Happen",
      },
      {
        type: "paragraph",
        text: "Traditional check-in processes are built on manual steps that stack up quickly. Every one of these steps adds time and introduces the possibility of error.",
      },
      {
        type: "list",
        items: [
          "Manual data entry — the receptionist types or writes visitor details by hand, one field at a time.",
          "Host tracking — staff must find, call, or email the host and wait for a response before the visitor can proceed.",
          "Paper forms — NDAs, health declarations, and visitor agreements are printed, signed, and physically filed.",
          "Badge printing — manually filling in printed badges or writing names by hand takes extra minutes.",
          "Simultaneous arrivals — when two or three visitors arrive at once, the queue forms immediately.",
        ],
      },
      {
        type: "heading",
        text: "Smart Check-in Tools That Eliminate the Wait",
      },
      {
        type: "paragraph",
        text: "Modern visitor management platforms are designed to remove every unnecessary step from the check-in process. Here's how the best systems tackle each bottleneck.",
      },
      {
        type: "heading",
        text: "Pre-Registration and QR Codes",
      },
      {
        type: "paragraph",
        text: "When a visitor is invited in advance, they receive a confirmation email containing a unique QR code. On arrival, they scan it at the kiosk — their details are pre-filled, their host is automatically notified, and their badge is printed. The entire process takes under 30 seconds. No queues. No manual entry. No waiting.",
      },
      {
        type: "heading",
        text: "Self-Service Kiosks",
      },
      {
        type: "paragraph",
        text: "For walk-in visitors without pre-registration, a self-service kiosk places the check-in process directly in the visitor's hands. They enter their name, select their host, sign any required agreements on-screen, and receive their badge — all without requiring any staff involvement. Reception staff are freed to handle complex queries rather than routine sign-ins.",
      },
      {
        type: "heading",
        text: "Automated Host Notifications",
      },
      {
        type: "paragraph",
        text: "The moment a visitor completes check-in, their host receives an instant notification via email, SMS, or a Slack message. There's no delay waiting for a receptionist to track someone down. Hosts can respond to acknowledge the visitor, and that response is visible at the front desk immediately.",
      },
      {
        type: "heading",
        text: "Digital Agreement Signing",
      },
      {
        type: "paragraph",
        text: "NDAs, health and safety declarations, and site rules can all be presented digitally during the check-in flow. Visitors read and sign on the kiosk screen, and the signed record is stored automatically. No paper. No filing. No chasing missing signatures later.",
      },
      {
        type: "heading",
        text: "The Real-World Impact",
      },
      {
        type: "list",
        items: [
          "Average check-in time drops from 3–5 minutes to under 60 seconds.",
          "Host response time improves by up to 70% when notifications are automated.",
          "Reception staff save an average of 8–12 hours per week on manual check-in tasks.",
          "Walk-in visitors report higher satisfaction scores at organisations using self-service kiosks.",
        ],
      },
      {
        type: "heading",
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "Speeding up visitor check-in is not just about saving a few minutes — it's about delivering a professional, frictionless experience that reflects well on your organisation from the very first second. With pre-registration, QR codes, self-service kiosks, and automated notifications working together, your front desk can handle any volume of visitors smoothly, without stress, and without delays.",
      },
    ],
  },
  {
    id: 3,
    slug: "workplace-security-visitor-tracking",
    title: "Enhancing Workplace Security with Visitor Tracking",
    description:
      "See how real-time visitor tracking, notifications, and access control help create a safer and more secure workplace.",
    date: "Jan 25, 2026",
    datetime: "2026-01-25",
    image: blogEntrance,
    category: { title: "Security" },
    author: authorGately,
    content: [
      {
        type: "paragraph",
        text: "Can you answer, right now, exactly who is in your building? In most workplaces the honest answer is no. Yet that single question — who is on-site, when, and why — lies at the heart of workplace security. Visitor tracking transforms it from an unanswerable question into a real-time fact.",
      },
      {
        type: "heading",
        text: "Why Visitor Visibility is a Security Imperative",
      },
      {
        type: "paragraph",
        text: "Uncontrolled visitor access creates a range of risks that organisations often underestimate until an incident occurs.",
      },
      {
        type: "list",
        items: [
          "Tailgating — unauthorised individuals follow legitimate visitors through secure doors without being logged.",
          "Overstaying — visitors who have not formally checked out may remain on-site long after their appointment ends.",
          "No emergency roll call — in a fire or evacuation, there is no accurate record of who needs to be accounted for.",
          "Liability exposure — if an incident occurs involving an unregistered visitor, the organisation has no documentation to rely on.",
          "Intellectual property risk — unmonitored visitors in sensitive areas (labs, server rooms, R&D floors) can access confidential information.",
        ],
      },
      {
        type: "heading",
        text: "Key Security Features in Modern Visitor Management",
      },
      {
        type: "heading",
        text: "Real-Time Visitor Logs",
      },
      {
        type: "paragraph",
        text: "Every check-in and check-out is recorded instantly, creating a live, timestamped log of everyone on-site. Security teams can query this log at any moment to see current occupancy, recent arrivals, or the history of a specific individual — all within seconds.",
      },
      {
        type: "heading",
        text: "Photo Capture and ID Verification",
      },
      {
        type: "paragraph",
        text: "During check-in, visitors can be photographed and asked to present valid ID. This creates a verified record tying a real identity to each visit. In high-security environments, this step acts as an additional access control layer before a visitor is admitted past reception.",
      },
      {
        type: "heading",
        text: "Watchlist and Alert Systems",
      },
      {
        type: "paragraph",
        text: "Advanced visitor management platforms allow security teams to maintain a watchlist of individuals who should not be granted access. When a blocked visitor attempts to check in, security staff receive an immediate alert before access is granted. This feature is particularly valuable in sectors like healthcare, finance, and critical infrastructure.",
      },
      {
        type: "heading",
        text: "Instant Host and Security Notifications",
      },
      {
        type: "paragraph",
        text: "Hosts are notified the moment their visitor arrives, reducing the window during which a visitor is unescorted in a reception area. Security teams can also be configured to receive alerts for specific visitor categories, long-stay visitors, or any check-in outside of normal business hours.",
      },
      {
        type: "heading",
        text: "Access Control Integration",
      },
      {
        type: "paragraph",
        text: "Visitor management platforms can integrate with physical access control systems to issue temporary, time-limited access credentials at check-in and automatically revoke them at check-out. This means a visitor's badge is not just a printed label — it is a cryptographically scoped access token that expires when it should.",
      },
      {
        type: "heading",
        text: "Compliance and Regulatory Benefits",
      },
      {
        type: "paragraph",
        text: "Visitor tracking directly supports compliance with a range of regulatory frameworks.",
      },
      {
        type: "list",
        items: [
          "GDPR — visitor data is collected with explicit consent, stored securely, and automatically purged after configurable retention periods.",
          "ISO 27001 — visitor logs form part of the physical security controls required by the information security management standard.",
          "Health & Safety legislation — a complete, real-time occupancy record is essential for emergency evacuation procedures and post-incident reporting.",
          "Industry-specific regulations — sectors such as healthcare (HIPAA), finance, and defence have strict visitor access requirements that a digital system helps satisfy.",
        ],
      },
      {
        type: "heading",
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "Security is not just about locks and cameras — it starts at the front door. A digital visitor management system gives your organisation complete, real-time visibility over everyone on-site, the tools to prevent unauthorised access, and the audit trail to demonstrate compliance. In an era when physical and digital security are increasingly intertwined, knowing who is in your building is not optional. It's foundational.",
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
