export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  role: string;
  proof: string;
  stack: string[];
  links: ProjectLink[];
  /** Screenshot path under public/. Swap the placeholder SVG for a real
   *  screenshot (webp/png) and update this path. See README. */
  image: string;
  imageAlt: string;
  /** Optional portrait phone screenshots shown as a small gallery strip. */
  gallery?: { src: string; alt: string }[];
  caseStudy: { heading: string; body: string }[];
}

export const projects: Project[] = [
  {
    id: 'trackmyxpense',
    name: 'TrackMyXpense',
    tagline:
      'Android expense tracker that reads UPI SMS messages and logs transactions automatically, so budgeting needs almost no manual entry.',
    role: 'Team of 3. I did the coding.',
    proof: 'Live product at trackmyxpense.in, with OCR receipt scanning and real-time budget alerts.',
    stack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Room', 'ML Kit OCR', 'UPI SMS sync'],
    links: [
      { label: 'TrackMyXpense live site', href: 'https://www.trackmyxpense.in' },
      { label: 'TrackMyXpense on GitHub', href: 'https://github.com/areyypriyanshu/expense-tracker' },
    ],
    image: '/images/projects/trackmyxpense-1.webp',
    imageAlt:
      "TrackMyXpense home dashboard showing this month's total spending and spending by category with progress bars",
    gallery: [
      {
        src: '/images/projects/trackmyxpense-3.webp',
        alt: 'TrackMyXpense transactions list with search, category filters, and dated expense entries',
      },
      {
        src: '/images/projects/trackmyxpense-1.webp',
        alt: "TrackMyXpense home dashboard showing this month's total spending and spending by category with progress bars",
      },
      {
        src: '/images/projects/trackmyxpense-2.webp',
        alt: 'TrackMyXpense analytics screen with monthly spending total, daily average, and a spending trend bar chart',
      },
    ],
    caseStudy: [
      {
        heading: 'The problem',
        body: 'Most expense trackers fail because people stop typing in every payment. In India, almost every payment already leaves a trace: a UPI or bank SMS. TrackMyXpense parses those messages into transactions, categorises them with rules, scans paper receipts with on-device OCR, and warns you before a budget breaks.',
      },
      {
        heading: 'My role',
        body: 'Built the app end to end in Kotlin and Jetpack Compose with MVVM and Clean Architecture: Room storage, analytics dashboards, recurring payments, CSV import and export, and an in-app finance chatbot for querying spending patterns.',
      },
      {
        heading: 'The bug I am proudest of catching',
        body: 'Budget reminders silently stopped firing once spending passed the set budget, exactly when the warning mattered most. I reproduced it, isolated the trigger condition, fixed it, and re-verified that users are now warned in real time as spending approaches and crosses the limit.',
      },
      {
        heading: 'How I tested it',
        body: 'Tested UPI SMS auto-sync against messages from multiple payment apps to confirm accurate detection and import, validated the auto-categorisation rules and budget alert triggers against expected outcomes, and checked the analytics dashboards for accuracy of the spending insights they show.',
      },
    ],
  },
  {
    id: 'smart-print-network',
    name: 'Smart Print Network',
    tagline:
      'Upload a PDF, compare nearby print shops by price, distance and queue, reserve a slot, pay cash at the counter and collect with a pickup code.',
    role: 'Full-stack build, customer and shop sides.',
    proof: '721 + 165 tests at 91.6% coverage, as reported in the repo README.',
    stack: ['React 19', 'FastAPI', 'PostgreSQL + PostGIS', 'MinIO', 'Docker', 'Clerk auth'],
    links: [
      { label: 'Smart Print Network on GitHub', href: 'https://github.com/areyypriyanshu/smart-printing-network' },
    ],
    image: '/images/projects/smart-print-network.webp',
    imageAlt: 'Smart Print Network example quote comparing prices across three print shops',
    caseStudy: [
      {
        heading: 'The problem',
        body: 'Getting a document printed near a college usually means walking shop to shop, asking prices, and waiting in an unknown queue. Smart Print Network makes it a marketplace: upload once, compare nearby shops by price, distance and queue wait, reserve, then collect with a pickup code.',
      },
      {
        heading: 'My role',
        body: 'Built the platform end to end: React 19 frontend, FastAPI backend, PostgreSQL with PostGIS for nearby-shop search, MinIO for file storage, Clerk for authentication, WebSocket live order updates, all running in Docker. Payment is cash at the counter by design, so there is no payment-gateway dependency for small shops.',
      },
      {
        heading: 'A decision that mattered',
        body: 'Order state is the heart of the product: uploaded, quoted, reserved, printing, ready, collected. I modelled that lifecycle explicitly and drove the customer and shop views from it, so both sides always agree on where an order stands, with live updates over WebSockets instead of refresh-and-hope.',
      },
      {
        heading: 'How I tested it',
        body: 'This is my most heavily tested project: the repo README reports 721 + 165 tests at 91.6% coverage across the platform. Testing a two-sided marketplace means covering the order lifecycle from both directions, including the unhappy paths: cancelled orders, stale queues and pickup-code mismatches.',
      },
    ],
  },
  {
    id: 'routeen',
    name: 'Routeen',
    tagline:
      'AI travel planner that turns trip details into a personalised itinerary with stays, activities, a budget estimate and a day-by-day plan.',
    role: 'Solo build, final-year agentic AI project.',
    proof: 'Live at planmytrip.dpdns.org, with a multi-agent planning pipeline.',
    stack: ['Flask', 'HTML/CSS/JS', 'Clerk auth', 'Gemini API', 'Cloudflare Pages', 'Render'],
    links: [
      { label: 'Routeen live site', href: 'https://planmytrip.dpdns.org' },
      { label: 'Routeen on GitHub', href: 'https://github.com/areyypriyanshu/plan-my-trip' },
    ],
    image: '/images/projects/routeen.webp',
    imageAlt: 'Routeen landing page with the headline Your route, thoughtfully planned over Indian halftone artwork of Varanasi ghats and a Mumbai to Goa route card',
    caseStudy: [
      {
        heading: 'The problem',
        body: 'Planning a trip means juggling stays, activities and a budget across a dozen tabs, and the plan falls apart the moment one piece changes. Routeen generates the whole itinerary in one pass, then re-plans when the pieces do not fit.',
      },
      {
        heading: 'My role',
        body: 'Designed and built the agentic pipeline: a Travel Manager coordinates Accommodation, Activity and Budget agents, checks the result, re-plans if needed, and hands off to an Itinerary agent for the day-by-day plan. Flask backend, vanilla HTML, CSS and JavaScript frontend, Clerk authentication with server-side session verification, and Gemini for itinerary generation. The frontend runs on Cloudflare Pages and the Flask API on Render, so it stays live without my home server.',
      },
      {
        heading: 'A decision that mattered',
        body: 'The coordinator runs at most three planning attempts and returns only safe status labels to the UI, so a flaky model response never leaks raw errors or half-finished plans to the user. Saved trips belong to the signed-in user, and no passwords are stored locally.',
      },
      {
        heading: 'How I tested it',
        body: 'Verified the auth flow end to end, including token signature, issuer and expiry checks on the server, and exercised the planning pipeline with awkward inputs: tiny budgets, long trips and conflicting preferences, checking that re-planning kicks in instead of returning an impossible itinerary.',
      },
    ],
  },
  {
    id: 'cloudlearn',
    name: 'CloudLearn',
    tagline:
      'E-learning platform for course creation, enrollment and video delivery, with strict role-based access for admins, instructors and students.',
    role: 'Solo build, self-hosted in production.',
    proof: 'Role-based access enforced in Firebase Security Rules, verified role by role.',
    stack: ['Vanilla JS', 'Vite', 'Firebase Auth', 'Firestore', 'Storage', 'Nginx'],
    links: [],
    image: '/images/projects/cloudlearn.webp',
    imageAlt: 'CloudLearn landing page with student and professor sign-in options',
    caseStudy: [
      {
        heading: 'The problem',
        body: 'Teachers and students need one place for courses, enrollment and learning material, without students seeing instructor controls or each other\u2019s data. CloudLearn keeps those roles cleanly separated.',
      },
      {
        heading: 'My role',
        body: 'Built the full-stack platform with Vanilla JS and Vite, Navigo for SPA routing, and Firebase Auth, Firestore and Storage behind it. Deployed and monitored it in production on my own home server, Ubuntu and CasaOS behind an Nginx reverse proxy.',
      },
      {
        heading: 'A decision that mattered',
        body: 'Access control lives in Firebase Security Rules, not just in the UI. Hiding a button is not security; the rules themselves decide what each role can read and write, so the data stays protected even if someone calls the backend directly.',
      },
      {
        heading: 'How I tested it',
        body: 'Designed and executed test scenarios for role-based access: signed in as admin, instructor and student, and confirmed each role could reach only its authorised data and flows. Ran functional and regression testing across releases, and tracked down post-deployment issues on the self-hosted server.',
      },
    ],
  },
];
