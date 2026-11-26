export const projects = [
  {
    slug: "nomad-travel",
    number: "01",
    name: "Nomad Travel",
    category: "FULL STACK · TRAVEL",
    summary: "A travel platform for exploring destination packages, submitting trip inquiries, and sharing reviews.",
    description:
      "Nomad Travel is a full-stack travel platform where users can explore destination packages, submit trip inquiries, and share reviews. It also includes an admin dashboard to manage packages, homepage content, inquiries, and review moderation.",
    problem:
      "Finding inspiration for a trip and organizing travel plans can feel scattered across different sources.",
    solution:
      "Combine destination discovery and trip inquiries with an admin dashboard for managing travel packages and user-generated content.",
    role: "Full-stack development",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "bcrypt"],
    github: "",
    demo: "https://travel-project-ldlq.onrender.com/",
    highlights: [
      "Built destination package browsing, trip inquiry submission, and customer reviews.",
      "Developed an admin dashboard to manage packages and homepage content.",
      "Added inquiry management and review moderation workflows.",
    ],
  },
  {
    slug: "fitness-club-management",
    number: "02",
    name: "Fitness Club Management System",
    category: "FULL STACK",
    summary: "A management dashboard concept for memberships, trainer bookings, and fitness club operations.",
    description:
      "A web application concept for bringing common gym operations into one place, including member records, trainer scheduling, and an administrative overview.",
    problem:
      "Managing member information and bookings across separate workflows can make daily gym operations harder to track.",
    solution:
      "Organize the main workflows into a clear dashboard with reusable forms, lists, and status indicators.",
    role: "Full-stack development",
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    image: "/images/fitness-club-preview.png",
    github: "https://github.com/YOUR_USERNAME/YOUR_REPOSITORY",
    demo: "https://royal-fitness-zeta.vercel.app/",
    highlights: [
      "Structured membership and booking workflows.",
      "Planned reusable dashboard and form components.",
      "Designed role-aware admin and member views.",
    ],
  },
  {
    slug: "expenso",
    number: "03",
    name: "Expenso",
    category: "FULL STACK · PERSONAL FINANCE",
    summary: "A personal finance app for tracking expenses, managing monthly budgets, and understanding spending habits through interactive reports.",
    description:
      "Expenso is a full-stack personal finance application designed to make expense tracking simple, visual, and accessible. It helps users understand their spending habits, set monthly budgets, and make better financial decisions through clear summaries and interactive reports. The app includes secure registration and login, password recovery, expense and budget management, searchable transaction history, and calendar-based spending exploration.",
    problem:
      "Keeping track of everyday spending and staying within a budget can be difficult when transactions and financial summaries are scattered across different places.",
    solution:
      "Bring expenses, budgets, and spending insights together in one responsive dashboard, with flexible filters and reports that make it easier to explore financial activity over time.",
    role: "Full-stack development",
    stack: ["JWT", "bcrypt", "REST APIs", "Local Storage"],
    github: "",
    demo: "https://expense-tracker-dgaj.onrender.com",
    highlights: [
      "Added secure registration and login with JWT authentication and bcrypt password encryption, plus email-token password recovery.",
      "Built expense and budget management with monthly totals, remaining budget, and spending percentage.",
      "Created interactive category charts, spending trends, recent transactions, and month-by-month spending history.",
      "Added transaction search, sorting, pagination, date grouping, and filters for category, payment method, amount, and date range.",
      "Supported calendar-based daily, monthly, yearly, and custom-date views, alongside budget history and performance analysis.",
      "Persisted filters and selected periods in local storage and designed a responsive interface with light and dark themes.",
    ],
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}
