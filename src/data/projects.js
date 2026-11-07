export const projects = [
  {
    slug: "nomad-travels",
    number: "01",
    name: "Nomad Travels",
    category: "FULL STACK · TRAVEL",
    summary: "A travel planning platform for exploring affordable group trips across India, comparing package tiers, and sending trip inquiries.",
    description:
      "Built Nomad Travels, a full-stack travel planning platform that helps travellers explore affordable trips across India, compare Standard, Moderate, and Premium packages, review day-by-day itineraries, download itinerary PDFs, and submit planning inquiries. The platform also includes an admin dashboard for managing packages, homepage content, customer inquiries, and traveller reviews.",
    problem:
      "Travellers need a clear way to compare trip options and itineraries, while the platform handles planning requests and package updates without online bookings or payments.",
    solution:
      "Created a destination and package browsing experience with tiered plans and detailed itineraries, supported by inquiry and review workflows and admin tools for managing site content.",
    role: "Full-stack development",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "jsPDF"],
    github: "https://github.com/fayzannnn/travel-project",
    demo: "https://travel-project-ldlq.onrender.com",
    highlights: [
      "Added Standard, Moderate, and Premium trip plans with pricing, accommodation, duration, and day-by-day itineraries.",
      "Implemented itinerary PDF downloads, trip-planning inquiries, and traveller reviews.",
      "Built admin tools for packages, homepage content, inquiries, and review moderation.",
      "Designed the platform around trip inquiries rather than online booking or payment.",
    ],
  },
  {
    slug: "visacheck-ai",
    number: "02",
    name: "VisaCheck AI",
    category: "AI · FULL STACK",
    summary: "An AI-assisted visa eligibility verification experience designed to make travel requirements easier to understand.",
    description:
      "VisaCheck is a concept for helping travelers organize their information and understand visa eligibility requirements. The application combines a React interface, a Node.js API, MongoDB persistence, and a separate Python-based AI component.",
    problem:
      "Visa rules can be confusing, and travelers may struggle to understand which requirements apply to their situation.",
    solution:
      "Build a guided eligibility flow with clear input steps, a structured result view, and an explainable summary of the factors considered.",
    role: "Frontend and full-stack development",
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Python"],
    image: "/images/visacheck-preview.png",
    github: "https://github.com/fayzannnn",
    demo: "",
    highlights: [
      "Designed a guided multi-step eligibility interface.",
      "Planned a REST API and MongoDB-backed user history.",
      "Separated AI inference from the main Node.js application.",
    ],
  },
  {
    slug: "royal-fitness",
    number: "03",
    name: "Royal Fitness",
    category: "FULL STACK",
    summary: "A MERN fitness club management app with Razorpay payments, Google sign-in, trainer management and an admin dashboard.",
    description:
      "A full MERN web application that brings gym operations into one place: memberships and payments, trainer management, real-time reviews, a chatbot, Excel export and an admin dashboard, in a dark athletic theme. The Express API is deployed on Render and the React frontend on Vercel.",
    problem:
      "Managing member information and bookings across separate workflows can make daily gym operations harder to track.",
    solution:
      "Organize the main workflows into a clear dashboard with reusable forms, lists, and status indicators.",
    role: "Full-stack development",
    stack: ["React", "Node.js", "Express", "MongoDB", "Razorpay"],
    image: "/images/fitness-club-preview.png",
    github: "https://github.com/fayzannnn",
    demo: "",
    highlights: [
      "Integrated Razorpay payments and Google OAuth sign-in.",
      "Built admin dashboards with trainer management and Excel export.",
      "Deployed the Express backend to Render and the React frontend to Vercel.",
    ],
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}
