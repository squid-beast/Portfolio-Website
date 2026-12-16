import { Contact, Page, pageMetadata, Row, Section } from "@/components/ui";
import { certification, education, habits } from "@/content/site";

export const metadata = pageMetadata("About");

export default function About() {
  return (
    <Page current="About">
      <Section title="How I work">
        <p>I like to check things before I trust them. Three habits come from that.</p>
        <ul className="mt-5 space-y-5">
          {habits.map((h) => (
            <li key={h.name}>
              <p className="font-medium">{h.name}</p>
              <p>{h.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Education">
        <ul className="space-y-5">
          {education.map((e) => (
            <li key={e.name}>
              <p>{e.name}</p>
              <p className="text-muted">{e.school}</p>
              <p className="text-muted">
                {e.span}, {e.detail}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Certification">
        <Row name={certification.name} line={certification.line} years={certification.span} />
      </Section>

      <Contact />
    </Page>
  );
}
