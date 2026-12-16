import type { ReactNode } from "react";
import { education, intro, links, profile, projects, research, siteUrl, work } from "@/content/site";

export const metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  sameAs: links.map((l) => l.href),
  worksFor: { "@type": "Organization", name: profile.employer },
  alumniOf: education.slice(0, 2).map((e) => ({ "@type": "CollegeOrUniversity", name: e.line })),
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16 grid gap-y-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
      <h2 className="text-muted">{title}</h2>
      {children}
    </section>
  );
}

function Row({ name, line, years }: { name: ReactNode; line: ReactNode; years: string }) {
  return (
    <>
      <span className="flex justify-between gap-6">
        <span>{name}</span>
        <span className="shrink-0 text-muted tabular-nums">{years}</span>
      </span>
      <span className="block text-muted">{line}</span>
    </>
  );
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="mx-auto max-w-[46rem] px-6 py-16 sm:py-28">
        <h1 className="font-medium">{profile.name}</h1>
        <p className="text-muted">{profile.role}</p>

        <div className="mt-10 max-w-[60ch] space-y-5">
          {intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <Section title="Work">
          <div className="space-y-5">
            {work.map((job, i) => (
              <details key={job.name} open={i === 0} className="group">
                <summary>
                  <Row
                    name={job.name}
                    years={job.years}
                    line={
                      <>
                        {job.line}{" "}
                        <span className="toggle">
                          <span className="group-open:hidden">more</span>
                          <span className="hidden group-open:inline">less</span>
                        </span>
                      </>
                    }
                  />
                </summary>
                <p className="mt-3 max-w-[52ch]">{job.more}</p>
              </details>
            ))}
          </div>
        </Section>

        <Section title="Research">
          <ul className="space-y-5">
            {research.map((r) => (
              <li key={r.name}>
                <Row name={<a href={r.href}>{r.name}</a>} line={r.line} years={r.years} />
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Projects">
          <ul className="space-y-5">
            {projects.map((p) => (
              <li key={p.name}>
                <a href={p.href}>{p.name}</a> <span className="text-muted">{p.line}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Education">
          <ul className="space-y-5">
            {education.map((e) => (
              <li key={e.name}>
                <Row {...e} />
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Contact">
          <div className="space-y-5">
            <p>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <ul className="flex gap-6">
              {links.map((l) => (
                <li key={l.name}>
                  <a href={l.href} rel="me">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </main>
    </>
  );
}
