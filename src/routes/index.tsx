import { createFileRoute } from "@tanstack/react-router";
import resume from "@/assets/resume.pdf.asset.json";
import salesSavvy from "@/assets/sales-savvy.jpg";

const TITLE = "Hemanth Kumar Reddy K — QA Engineer · Java Full Stack · Cybersecurity";
const DESC =
  "Portfolio of Hemanth Kumar Reddy K, Trainee Test Engineer in Bengaluru with experience in game QA, Java full stack development and VAPT.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const GH = "https://github.com/hemanth-devzone";
const LI = "https://www.linkedin.com/in/hemanth-kumar-reddy-k";
const EMAIL = "hemanthkumarreddyk1@gmail.com";

const experience = [
  {
    role: "Trainee Test Engineer",
    org: "Side International Studios",
    place: "Bengaluru",
    date: "Jun 2026 — Present",
    points: [
      "Test unreleased games across Mobile, PC, PS4/PS5 and Xbox One/Series S/X — test plans, functional & regression runs.",
      "Log and manage defects in Jira with clear repro steps, severity and evidence.",
      "Analyse network traffic and API responses with Charles Proxy to catch backend issues.",
    ],
  },
  {
    role: "Java Full Stack Intern",
    org: "KodNest",
    place: "Bengaluru",
    date: "Feb — Nov 2025",
    points: [
      "Built full-stack apps with Java, Spring Boot, Hibernate, React, Angular and MySQL.",
      "TDD with JUnit, API validation in Postman, Agile sprints with Git & Maven.",
      "Delivered Sales-Savvy, LearnSphere and an Employee Management System.",
    ],
  },
  {
    role: "Cybersecurity Intern",
    org: "Supraja Technologies",
    place: "Tirupati",
    date: "Mar — Sep 2024",
    points: [
      "Web app VAPT using Nmap, Burp Suite, OWASP ZAP and Nessus.",
      "Led a 3-member team to build a Python Webcam Security Tool.",
      "Automated repetitive security analysis with Python scripts.",
    ],
  },
];

const projects = [
  { name: "LearnSphere LMS", stack: "Spring Boot · Angular · MySQL", desc: "Multi-role LMS with RBAC for Admin, Trainer and Student.", url: `${GH}/LearnSphere_FullStack_LMS` },
  { name: "Webcam Security Tool", stack: "Python · Tkinter · SMTP · Registry", desc: "Blocks webcam spyware with registry control and email OTP.", url: `${GH}/Webcam-Security-Tool` },
  { name: "Employee Management System", stack: "Java Swing · Hibernate · MySQL", desc: "Desktop CRUD system for employee records.", url: `${GH}/EmployeeManagementSystem` },
  { name: "ResultHub", stack: "TypeScript · React", desc: "Front-end for browsing and checking academic results.", url: `${GH}/ResultHub-Frontend` },
];

const skills: [string, string[]][] = [
  ["Languages", ["Java", "Python", "JavaScript", "SQL"]],
  ["Backend", ["Spring Boot", "Hibernate", "JDBC", "REST APIs", "Microservices", "Maven"]],
  ["Frontend", ["React", "Angular", "HTML5", "CSS"]],
  ["QA & Testing", ["Manual", "Exploratory", "Regression", "Jira", "Charles Proxy", "JUnit", "Postman"]],
  ["Cybersecurity", ["Burp Suite", "OWASP ZAP", "Nmap", "Nessus", "Metasploit", "OWASP Top 10"]],
  ["Databases & Tools", ["MySQL", "Oracle DB", "Git", "GitHub", "Agile", "SDLC"]],
];

const certs = [
  ["Java Full Stack Development", "KodNest"],
  ["Cloud Computing", "NPTEL"],
  ["Python Full Stack (Short-term)", "ExcelR · APSCHE"],
  ["Basics of Python", "Infosys Springboard"],
];

const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">{children}</span>
);
const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="glass rounded-full px-3 py-1 text-xs font-medium text-foreground/70">{children}</span>
);
const btnPrimary =
  "rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:bg-primary/80";
const btnGlass =
  "glass rounded-full px-6 py-3 text-sm font-semibold text-foreground/80 transition hover:bg-secondary";

function Index() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background text-foreground/90">
      <div className="glow-a" />
      <div className="glow-b" />

      <div className="relative mx-auto max-w-6xl px-6 py-10">
        <nav className="mb-12 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <div className="glass grid size-9 place-items-center rounded-xl font-extrabold text-primary">H</div>
            <span className="font-bold tracking-tight">Hemanth Kumar Reddy K</span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-muted-foreground sm:flex">
            <a href="#projects" className="transition hover:text-foreground">Projects</a>
            <a href="#experience" className="transition hover:text-foreground">Experience</a>
            <a href="#skills" className="transition hover:text-foreground">Skills</a>
            <a href="#contact" className="transition hover:text-foreground">Contact</a>
          </div>
          <a href={`mailto:${EMAIL}`} className="rounded-full bg-primary/90 px-5 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition hover:bg-primary">
            Let's talk
          </a>
        </nav>

        <div id="top" className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* hero */}
          <div className="glass flex flex-col justify-between rounded-3xl p-8 md:col-span-4 md:row-span-2">
            <div>
              <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
                Bengaluru · Open to work
              </div>
              <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
                QA Engineer &amp;<br />Java Full Stack dev<br />
                <span className="text-gradient">who breaks things ethically.</span>
              </h1>
              <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
                CS graduate with 1+ year across game QA, Java full stack development and cybersecurity/VAPT —
                building secure, scalable apps with Spring Boot, React and MySQL.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              {["Java", "Spring Boot", "React", "Angular", "Python", "MySQL", "Jira", "Burp Suite"].map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </div>

          {/* identity card */}
          <div className="glass flex flex-col rounded-3xl p-5 md:col-span-2 md:row-span-2">
            <div className="relative mb-4 grid aspect-square w-full place-items-center overflow-hidden rounded-2xl bg-muted">
              <div className="glow-a !left-[-50%] !top-[-50%] !h-full !w-full" />
              <span className="text-gradient relative text-8xl font-extrabold tracking-tighter">HK</span>
            </div>
            <p className="text-sm leading-relaxed text-foreground/70">
              Currently a <span className="font-medium text-accent">Trainee Test Engineer at Side</span>, testing
              unreleased games for global clients. Open to QA, Java backend and VAPT roles.
            </p>
            <a href={resume.url} download className={`${btnGlass} mt-4 text-center`}>Download resume</a>
          </div>

          {/* stats */}
          {[
            ["1+", "Year of professional experience", "text-primary"],
            ["3", "Internships & roles across QA, dev, security", "text-accent"],
            ["7", "Gaming platforms tested on", "text-foreground"],
          ].map(([n, l, c]) => (
            <div key={l} className="glass flex flex-col justify-between rounded-3xl p-6 md:col-span-2">
              <div className={`text-5xl font-extrabold tracking-tight ${c}`}>{n}</div>
              <div className="mt-3 text-sm text-muted-foreground">{l}</div>
            </div>
          ))}

          {/* featured */}
          <a
            id="projects"
            href={`${GH}/Sales-Savvy`}
            target="_blank"
            rel="noreferrer"
            className="glass group flex scroll-mt-8 flex-col justify-between rounded-3xl p-7 transition hover:bg-secondary md:col-span-4 md:row-span-2"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <Label>Featured</Label>
                <span className="font-mono text-xs text-muted-foreground">github.com/hemanth-devzone</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight">Sales-Savvy</h2>
              <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">
                E-commerce platform with authentication, order processing and product management — optimized SQL
                and REST API handling for performance and reliability.
              </p>
              <p className="mt-3 font-mono text-xs text-accent">Java · Spring Boot · React · MySQL · REST</p>
            </div>
            <img
              src={salesSavvy}
              alt="Sales-Savvy dashboard"
              width={1280}
              height={720}
              loading="lazy"
              className="mt-6 aspect-video w-full rounded-2xl object-cover outline outline-1 -outline-offset-1 outline-border transition group-hover:scale-[1.01]"
            />
          </a>

          {/* project list */}
          <div className="glass flex flex-col rounded-3xl p-7 md:col-span-2 md:row-span-2">
            <div className="mb-5"><Label>Selected work</Label></div>
            <div className="flex flex-col gap-5">
              {projects.map((p) => (
                <a key={p.name} href={p.url} target="_blank" rel="noreferrer" className="group">
                  <div className="text-sm font-semibold text-foreground transition group-hover:text-accent">{p.name} ↗</div>
                  <div className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.desc}</div>
                  <div className="mt-1 font-mono text-[11px] text-foreground/45">{p.stack}</div>
                </a>
              ))}
            </div>
            <a href={GH} target="_blank" rel="noreferrer" className="mt-auto pt-6 text-sm font-semibold text-primary hover:text-accent">
              All repositories →
            </a>
          </div>

          {/* experience */}
          <div id="experience" className="glass scroll-mt-8 rounded-3xl p-8 md:col-span-6">
            <Label>Experience</Label>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {experience.map((e) => (
                <div key={e.org} className="rounded-2xl bg-muted p-6">
                  <div className="font-mono text-[11px] text-accent">{e.date}</div>
                  <h3 className="mt-2 text-lg font-bold tracking-tight">{e.role}</h3>
                  <div className="text-sm text-muted-foreground">{e.org} · {e.place}</div>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/70">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-2"><span className="text-primary">▸</span>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* skills */}
          <div id="skills" className="glass scroll-mt-8 rounded-3xl p-8 md:col-span-4">
            <Label>Toolkit</Label>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {skills.map(([cat, items]) => (
                <div key={cat}>
                  <div className="mb-3 text-sm font-semibold">{cat}</div>
                  <div className="flex flex-wrap gap-2">{items.map((i) => <Chip key={i}>{i}</Chip>)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* education */}
          <div className="glass flex flex-col rounded-3xl p-7 md:col-span-2">
            <Label>Education</Label>
            <h3 className="mt-4 text-lg font-bold tracking-tight">B.Tech, Computer Science &amp; Engineering</h3>
            <p className="text-sm text-muted-foreground">Sri Venkateswara College of Engineering, Tirupati</p>
            <p className="mt-1 font-mono text-[11px] text-foreground/45">Dec 2021 — Jul 2025</p>
            <div className="mt-6"><Label>Certifications</Label></div>
            <div className="mt-4 space-y-3">
              {certs.map(([c, o]) => (
                <div key={c}>
                  <div className="text-sm font-semibold">{c}</div>
                  <div className="font-mono text-[11px] text-muted-foreground">{o}</div>
                </div>
              ))}
            </div>
          </div>

          {/* cta */}
          <div id="contact" className="glass flex scroll-mt-8 flex-col items-center justify-between gap-6 rounded-3xl p-8 sm:flex-row md:col-span-6">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight">Let's build something that actually works.</h3>
              <p className="mt-1 text-muted-foreground">
                <a href={`mailto:${EMAIL}`} className="hover:text-accent">{EMAIL}</a> · +91 82174 58164
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={GH} target="_blank" rel="noreferrer" className={btnPrimary}>View GitHub</a>
              <a href={LI} target="_blank" rel="noreferrer" className={btnGlass}>LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between font-mono text-xs text-foreground/40">
          <span>© 2026 Hemanth Kumar Reddy K</span>
          <span>hemanth-devzone · github</span>
        </div>
      </div>
    </div>
  );
}
