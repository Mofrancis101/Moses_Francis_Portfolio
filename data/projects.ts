import type { StaticImageData } from "next/image";
import type { LucideIcon } from "lucide-react";
import { Clapperboard, Flower2, IceCreamCone, Leaf, Scissors } from "lucide-react";

import barberHome from "@/public/images/projects/barbershop/Screenshot 2026-12-03 130958.png";
import barberServices from "@/public/images/projects/barbershop/Screenshot 2026-12-03 131024.png";
import barberInfo from "@/public/images/projects/barbershop/Screenshot 2026-12-03 131037.png";

export type ProjectStatus = "in-development" | "completed";

export interface ProjectScreenshot {
  src: StaticImageData;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  status: ProjectStatus;
  icon: LucideIcon;
  technologies: string[];
  /** Project background: what it is and why it exists. */
  description: string;
  /** Label for the role/contributions block, e.g. "My Role" or "My Contributions". */
  roleLabel?: string;
  /** Individual role or contributions. Leave undefined rather than guessing. */
  role?: string;
  /** Development process (methodology, workflow). Leave undefined rather than guessing. */
  process?: string;
  /** Lessons learned. */
  learningOutcomes: string;
  /** Exact live URL. Only set when the site is actually deployed. */
  liveUrl?: string;
  /** Screenshots for the gallery. An empty array shows the "coming soon" placeholder. */
  screenshots?: ProjectScreenshot[];
  /** Academic group project details. Fill in course and team members when available. */
  teamProject?: boolean;
  course?: string;
  teamMembers?: string[];
}

export const projects: Project[] = [
  {
    slug: "barber-shop",
    title: "Barber Shop Management System",
    status: "in-development",
    icon: Scissors,
    technologies: ["React Native", "Expo", "Django", "Python", "REST APIs"],
    description:
      "I am developing a full-stack application for a barber shop client to simplify appointment booking, service management, staff scheduling, and product sales. The application is designed to provide customers with an easy way to explore available services and book appointments while allowing the business owner to manage daily operations.",
    roleLabel: "My Role",
    role: "Independent software developer responsible for application design, frontend development, backend development, database design, and API integration.",
    learningOutcomes:
      "This project is helping me gain practical experience in client requirements, full-stack development, user interface design, and third-party service integration.",
    screenshots: [
      {
        src: barberHome,
        alt: "Barber shop application home page with a gold and black design, Book Now and Our Services buttons",
        caption: "Home page with booking call-to-action",
      },
      {
        src: barberServices,
        alt: "Barber profiles with Profile and Book buttons above a Popular Services section showing haircut prices and durations",
        caption: "Barber profiles and popular services",
      },
      {
        src: barberInfo,
        alt: "About section, weekly opening hours, and location details with Directions and Contact buttons",
        caption: "Business information, hours, and location",
      },
    ],
  },
  {
    slug: "hometold-reels",
    title: "Hometold Reels",
    status: "in-development",
    icon: Clapperboard,
    technologies: ["React Native", "Expo", "Next.js", "Django", "Python", "PostgreSQL"],
    description:
      "Hometold Reels is a short-form entertainment streaming platform designed to provide users with engaging episodic stories and dramas. The platform is intended to support content discovery, subscription-based access, and an enjoyable viewing experience across mobile and web devices.",
    roleLabel: "My Role",
    role: "Founder and software developer responsible for planning the platform, designing the system architecture, developing the application, and exploring scalable solutions for content delivery and payment integration.",
    learningOutcomes:
      "This project is helping me develop a deeper understanding of software architecture, mobile development, scalable backend systems, subscription models, and product development.",
    // Add 2–3 screenshots here when available: import them at the top of this
    // file (like the barber shop images) and list them in this array.
    screenshots: [],
  },
  {
    slug: "fargo-spa",
    title: "Fargo Spa & Wellness Web Application",
    status: "completed",
    icon: Flower2,
    technologies: [
      "ASP.NET Core Blazor",
      "C#",
      "Entity Framework Core",
      "SQLite",
      "Google Cloud Platform",
    ],
    description:
      "A team-developed web application designed to manage the operations of a spa and wellness business. The application includes role-based dashboards, service catalog management, staff scheduling, booking oversight, and reporting.",
    // TODO: add your individual contributions to this team project.
    learningOutcomes:
      "This project strengthened my understanding of full-stack development, Scrum methodology, teamwork, database integration, and cloud deployment.",
    liveUrl: "https://fargospa.duckdns.org/",
    teamProject: true,
    // TODO: course: "COURSE NAME",
    // TODO: teamMembers: ["Name", "Name"],
  },
  {
    slug: "ice-cream",
    title: "Ice Cream Ordering Web Application",
    status: "completed",
    icon: IceCreamCone,
    technologies: ["Angular", "TypeScript", "Firebase", "Firestore"],
    description:
      "A team-developed web application that allows customers to browse ice cream products, place orders, and schedule pickups. The application also includes authentication, shopping cart functionality, and administrative features.",
    roleLabel: "My Contributions",
    role: "Worked on the administrative dashboard, authentication, menu management, and order management.",
    learningOutcomes:
      "This project improved my understanding of frontend development, authentication, database integration, and collaboration in a software development team.",
    liveUrl: "https://mosesfrancis-source.github.io/My-IceCreamWeb/",
    teamProject: true,
    // TODO: course: "COURSE NAME",
    // TODO: teamMembers: ["Name", "Name"],
  },
  {
    slug: "green-lawn",
    title: "Green Lawn Fargo Service Management System",
    status: "completed",
    icon: Leaf,
    technologies: ["PHP", "MySQL", "HTML", "CSS", "SQL"],
    description:
      "A database-driven web application designed to manage lawn care service requests, customer accounts, bookings, and administrative operations.",
    learningOutcomes:
      "This project strengthened my understanding of relational database design, SQL queries, prepared statements, authentication, and backend development.",
    liveUrl: "https://students.cs.ndsu.nodak.edu/~moses.francis/green_lawn_web/about.php",
  },
];
