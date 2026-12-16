import { Page, pageMetadata, Section } from "@/components/ui";
import { skills } from "@/content/site";

export const metadata = pageMetadata("Skills");

export default function Skills() {
  return (
    <Page current="Skills">
      {skills.map((s) => (
        <Section key={s.name} title={s.name}>
          <p>{s.items.join(", ")}</p>
          <p className="mt-2 text-muted">{s.where}</p>
        </Section>
      ))}
    </Page>
  );
}
