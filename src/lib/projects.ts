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
    tagline: "A Java sales management application for products, customers and orders.",
    category: "Java · Sales Management",
    period: "KodNest · 2025",
    repo: `${GH}/Sales-Savvy`,
    stack: ["Java", "Spring Boot", "React", "MySQL", "REST APIs", "JUnit", "Postman", "Maven"],
    overview:
      "Sales-Savvy is a sales management application built with Java and Spring Boot. It brings product, customer and order workflows together behind REST APIs and a MySQL database.",
    goals: [
      "Bring product, customer and sales workflows into one application.",
      "Demonstrate secure REST API design using Java and Spring Boot.",
      "Use a relational database to keep business records organised.",
    ],
    contributions: [
      "Built the Spring Boot application and its RESTful backend structure.",
      "Implemented product, customer, order and sales-management workflows.",
      "Integrated MySQL persistence and JWT-based authentication.",
      "Validated API behaviour with Postman and applied test-driven development with JUnit.",
    ],
    outcomes: [
      "Delivered a working sales-management application with modular Spring Boot services.",
      "Demonstrated authenticated REST operations backed by MySQL.",
      "Built practical experience across API design, persistence and testing.",
    ],
  },
  {
    slug: "learnsphere",
    name: "LearnSphere LMS",
    tagline: "A multi-role learning management system.",
    category: "Full Stack · EdTech",
    period: "KodNest · 2025",
    repo: `${GH}/LearnSphere_FullStack_LMS`,
    stack: ["Java", "Spring Boot", "Thymeleaf", "Bootstrap", "Spring Data JPA", "MySQL", "Razorpay"],
    overview:
      "LearnSphere is an e-learning platform with dedicated student and trainer experiences, course and lesson management, and online course purchases.",
    goals: [
      "Give learners and trainers a dedicated space to use the platform.",
      "Support course creation, lessons, registration and course purchases.",
      "Make learning content and workflows accessible through a responsive web experience.",
    ],
    contributions: [
      "Contributed to the full-stack LMS built with Spring Boot and Thymeleaf templates.",
      "Worked on learner and trainer workflows for course and lesson management.",
      "Used Spring Data JPA and MySQL for persistence.",
      "Helped build a responsive interface with HTML, CSS and Bootstrap.",
    ],
    outcomes: [
      "Delivered a working e-learning platform with separate student and trainer experiences.",
      "Included course purchase support through Razorpay integration.",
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
