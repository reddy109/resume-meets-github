import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getProject, projects } from "@/lib/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.project;
    const title = `${p.name} — Case study · Hemanth Kumar Reddy K`;
    return {
      meta: [
        { title },
        { name: "description", content: p.tagline + " " + p.overview.slice(0, 100) },
        { property: "og:title", content: title },
        { property: "og:description", content: p.tagline },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center bg-background text-center">
      <div>
        <h1 className="text-3xl font-extrabold">Project not found</h1>
        <Link to="/" className="mt-4 inline-block text-primary">← Back home</Link>
      </div>
    </div>
  ),
  component: CaseStudy,
});

function Section({ title, items, marker }: { title: string; items: string[]; marker: string }) {
  return (
    <div className="glass rounded-3xl p-7">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">{title}</span>
      <ul className="mt-5 space-y-3 text-sm leading-relaxed text-foreground/75">
        {items.map((i) => (
          <li key={i} className="flex gap-3"><span className="text-primary">{marker}</span>{i}</li>
        ))}
      </ul>
    </div>
  );
}

function CaseStudy() {
  const { project: p } = Route.useLoaderData();
  const others = projects.filter((x) => x.slug !== p.slug);
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground/90">
      <div className="glow-a" />
      <div className="glow-b" />
      <div className="relative mx-auto max-w-6xl px-6 py-10">
        <nav className="mb-12 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="glass grid size-9 place-items-center rounded-xl font-extrabold text-primary">H</div>
            <span className="font-bold tracking-tight">Hemanth Kumar Reddy K</span>
          </Link>
          <Link to="/" hash="projects" className="text-sm text-muted-foreground hover:text-foreground">← All projects</Link>
        </nav>

        <div className="grid gap-4 md:grid-cols-6">
          <div className="glass rounded-3xl p-8 md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">{p.category} · {p.period}</div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-6xl">{p.name}</h1>
            <p className="text-gradient mt-3 text-xl font-bold">{p.tagline}</p>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">{p.overview}</p>
          </div>
          <div className="glass flex flex-col rounded-3xl p-7 md:col-span-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">Technologies</span>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="glass rounded-full px-3 py-1 text-xs font-medium text-foreground/70">{s}</span>
              ))}
            </div>
            <a href={p.repo} target="_blank" rel="noreferrer" className="mt-auto rounded-full bg-primary px-6 py-3 pt-3 text-center text-sm font-semibold text-primary-foreground shadow-glow transition hover:bg-primary/80">
              View code on GitHub ↗
            </a>
          </div>
          <div className="md:col-span-2"><Section title="Goals" items={p.goals} marker="◎" /></div>
          <div className="md:col-span-2"><Section title="My contributions" items={p.contributions} marker="▸" /></div>
          <div className="md:col-span-2"><Section title="Outcomes" items={p.outcomes} marker="✓" /></div>

          <div className="glass rounded-3xl p-7 md:col-span-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">More case studies</span>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {others.map((o) => (
                <Link key={o.slug} to="/projects/$slug" params={{ slug: o.slug }} className="group rounded-2xl bg-muted p-5 transition hover:bg-secondary">
                  <div className="font-semibold group-hover:text-accent">{o.name} →</div>
                  <div className="mt-1 text-xs text-muted-foreground">{o.tagline}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
