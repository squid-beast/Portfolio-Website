import Link from "next/link";
import { Contact, Page, Row, Section } from "@/components/ui";
import { education, employers, intro, links, profile, projects, siteUrl, study } from "@/content/site";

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
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
};

export default function Overview() {
  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="mt-10 max-w-[60ch]">{intro}</p>

      <Section title="Work">
        <ul className="space-y-5">
          {employers.map((e) => (
            <li key={e.id}>
              <Row name={<Link href={`/work#${e.id}`}>{e.name}</Link>} line={e.line} years={e.years} />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Projects">
        <ul className="space-y-5">
          {projects
            .filter((p) => p.featured)
            .map((p) => (
              <li key={p.id}>
                <Link href={`/projects#${p.id}`}>{p.name}</Link> <span className="text-muted">{p.line}</span>
              </li>
            ))}
          <li>
            <Link href="/projects">All projects</Link>
          </li>
        </ul>
      </Section>

      <Section title="Research">
        <Row name={<Link href="/research">{study.name}</Link>} line={study.line} years={study.year} />
      </Section>

      <Contact />
    </Page>
  );
}
