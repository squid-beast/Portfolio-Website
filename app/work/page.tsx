import { Page, pageMetadata, Row } from "@/components/ui";
import { employers } from "@/content/site";

export const metadata = pageMetadata("Work");

export default function Work() {
  return (
    <Page current="Work">
      {employers.map((e) => (
        <section key={e.id} id={e.id} className="mt-16 scroll-mt-8">
          <h2 className="font-medium">{e.name}</h2>
          <div className="mt-5 space-y-10">
            {e.roles.map((r) => (
              <article key={r.title}>
                <Row name={<h3>{r.title}</h3>} years={r.span} />
                <div className="mt-3 max-w-[62ch] space-y-3">
                  {r.text.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  <p className="text-muted">{r.tools.join(", ")}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </Page>
  );
}
