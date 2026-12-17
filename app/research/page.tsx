import { Links, Page, pageMetadata, Row } from "@/components/ui";
import { publication, study } from "@/content/site";

export const metadata = pageMetadata("Research");

export default function Research() {
  return (
    <Page current="Research">
      <section className="mt-16">
        <Row name={<h2 className="font-medium">{study.name}</h2>} line={study.status} years={study.year} />
        <div className="mt-6 max-w-[62ch] space-y-6">
          {study.sections.map((s) => (
            <div key={s.title}>
              <h3 className="text-muted">{s.title}</h3>
              <p>{s.text}</p>
              {s.table ? (
                <table className="mt-4 w-full tabular-nums">
                  <thead>
                    <tr className="text-muted">
                      {s.table.head.map((h, i) => (
                        <th key={h} scope="col" className={`pb-1 font-normal ${i ? "text-right" : "text-left"}`}>
                          {h || <span className="sr-only">Measure</span>}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map(([name, ...values]) => (
                      <tr key={name}>
                        <th scope="row" className="py-1 text-left font-normal">
                          {name}
                        </th>
                        {values.map((v) => (
                          <td key={v} className="py-1 text-right">
                            {v}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : null}
            </div>
          ))}
          <Links items={study.links} of={study.name} />
        </div>
      </section>

      <section className="mt-16">
        <Row name={<h2 className="font-medium">{publication.name}</h2>} years={publication.year} />
        <div className="max-w-[62ch] space-y-3">
          <p className="text-muted">{publication.line}</p>
          <p>{publication.text}</p>
          <Links items={publication.links} of={publication.name} />
        </div>
      </section>
    </Page>
  );
}
