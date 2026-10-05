const GH = "https://github.com/hemanth-devzone";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  period: string;
  repo: string;
  stack: string[];
  overview: string;
  goals: string[];
  contributions: string[];
  outcomes: string[];
};

export const projects: Project[] = [
  {
    slug: "sales-savvy",
    name: "Sales-Savvy",
    tagline: "A full-stack e-commerce platform built for reliability.",
    category: "Full Stack · E-commerce",
    period: "KodNest · 2025",
    repo: `${GH}/Sales-Savvy`,
    stack: ["Java", "Spring Boot", "React", "MySQL", "REST APIs", "JUnit", "Postman", "Maven"],
    overview:
      "Sales-Savvy is an end-to-end online store with customer and admin experiences — browsing products, managing a cart, placing orders, and managing the catalogue.",
    goals: [
      "Build a secure, scalable backend for products, carts and orders.",
      "Give admins tools to manage the product catalogue and track orders.",
      "Keep API responses fast and predictable under realistic loads.",
    ],
    contributions: [
      "Designed the REST API and the MySQL schema for users, products, carts and orders.",
      "Implemented authentication and role-based access for customers and admins.",
      "Built the order-processing and product-management modules in Spring Boot.",
      "Connected the React front-end to the API and handled error and loading states.",
      "Wrote JUnit tests and validated every endpoint with Postman.",
    ],
    outcomes: [
      "Delivered a working, production-quality store end to end.",
      "Optimized SQL queries and response handling for better performance.",
      "Gained full ownership of the stack from database to UI.",
    ],
  },
  {
    slug: "learnsphere",
    name: "LearnSphere LMS",
    tagline: "A multi-role learning management system.",
    category: "Full Stack · EdTech",
    period: "KodNest · 2025",
    repo: `${GH}/LearnSphere_FullStack_LMS`,
    stack: ["Java", "Spring Boot", "Angular", "MySQL", "REST APIs", "RBAC"],
    overview:
      "LearnSphere is an e-learning platform where admins, trainers and students each get their own tailored experience — from creating courses to enrolling and learning.",
    goals: [
      "Support three distinct personas: Admin, Trainer and Student.",
      "Let trainers publish courses and students enrol and track learning.",
      "Keep each role's data and actions strictly separated.",
    ],
    contributions: [
      "Designed role-based access control (RBAC) across all modules.",
      "Built the RESTful APIs for courses, lessons, users and enrolments.",
      "Integrated the Angular front-end with the Spring Boot backend.",
      "Added functional test coverage across every module.",
    ],
    outcomes: [
      "Shipped a complete LMS with clean separation between roles.",
      "Reinforced secure-by-design thinking in a real application.",
      "Featured on my LinkedIn as a flagship full-stack project.",
    ],
  },
  {
    slug: "webcam-security-tool",
    name: "Webcam Security Tool",
    tagline: "Desktop protection against webcam spyware.",
    category: "Cybersecurity · Endpoint",
    period: "Supraja Technologies · 2024",
    repo: `${GH}/Webcam-Security-Tool`,
    stack: ["Python", "Tkinter", "Pillow", "smtplib", "Windows Registry"],
    overview:
      "A Python desktop app that stops spyware from secretly using your webcam by disabling it at the operating-system level, protected by email OTP.",
    goals: [
      "Prevent unauthorized webcam access on Windows machines.",
      "Make sure only the verified owner can turn the webcam back on.",
      "Alert the owner instantly about access attempts.",
    ],
    contributions: [
      "Led a 3-member team from planning to delivery.",
      "Implemented webcam enable/disable via Windows Registry access control.",
      "Built OTP authentication and automated email alerts using SMTP.",
      "Designed the Tkinter desktop interface.",
    ],
    outcomes: [
      "Validated across authorized and unauthorized access scenarios.",
      "Earned a letter of recommendation from Supraja Technologies.",
      "Applied endpoint security and scripting in a real tool.",
    ],
  },
  {
    slug: "employee-management-system",
    name: "Employee Management System",
    tagline: "Clean CRUD for an organisation's people data.",
    category: "Java · Desktop",
    period: "KodNest · 2025",
    repo: `${GH}/EmployeeManagementSystem`,
    stack: ["Java", "Swing", "Hibernate", "MySQL"],
    overview:
      "A desktop application to add, view, update and remove employee records, backed by Hibernate and MySQL.",
    goals: [
      "Make employee record management simple and reliable.",
      "Use an ORM for clean, maintainable database access.",
    ],
    contributions: [
      "Built the Swing interface for all CRUD operations.",
      "Mapped entities with Hibernate and designed the MySQL schema.",
      "Applied OOP principles and MVC structure throughout.",
    ],
    outcomes: [
      "Delivered a complete, working CRUD system.",
      "Strengthened skills in Hibernate, schema design and layered architecture.",
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
