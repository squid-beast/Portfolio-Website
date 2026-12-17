import { Links, Page, pageMetadata } from "@/components/ui";
import { projects } from "@/content/site";

export const metadata = pageMetadata("Projects");

export default function Projects() {
  return (
    <Page current="Projects">
      {projects.map((p) => (
        <section key={p.id} id={p.id} className="mt-14 max-w-[62ch] scroll-mt-8 space-y-3">
          <h2 className="font-medium">{p.name}</h2>
          <p>{p.text}</p>
          <p className="text-muted">{p.tools.join(", ")}</p>
          <Links items={p.links} of={p.name} />
        </section>
      ))}
    </Page>
  );
}
