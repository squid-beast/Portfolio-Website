import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { links, pages, profile } from "@/content/site";

type PageName = (typeof pages)[number]["name"];

export function pageMetadata(name: PageName): Metadata {
  const { path, description } = pages.find((p) => p.name === name)!;
  const title = `${name}, ${profile.name}`;
  return {
    title: name,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: profile.name, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

/** The frame of every page: name, links to the other pages, content. Leave `current` out on the overview. */
export function Page({ current, children }: { current?: PageName; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-[46rem] px-6 py-16 sm:py-28">
      {current ? (
        <>
          <p className="font-medium">
            <Link href="/">{profile.name}</Link>
          </p>
          <h1 className="sr-only">{current}</h1>
        </>
      ) : (
        <h1 className="font-medium">{profile.name}</h1>
      )}
      <p className="text-muted">{profile.role}</p>
      <nav aria-label="Pages" className="mt-5">
        <ul className="flex flex-wrap justify-between gap-x-3 gap-y-5 sm:justify-start sm:gap-x-6">
          {pages.map((p) => (
            <li key={p.path}>
              <Link href={p.path} aria-current={p.name === current ? "page" : undefined}>
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {children}
    </main>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16 grid gap-y-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
      <h2 className="text-muted">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

/** A name with its dates on the right and an optional grey line below. */
export function Row({ name, line, years }: { name: ReactNode; line?: ReactNode; years: string }) {
  return (
    <>
      <div className="flex justify-between gap-4">
        <div>{name}</div>
        <div className="shrink-0 text-muted tabular-nums">{years}</div>
      </div>
      {line ? <p className="text-muted">{line}</p> : null}
    </>
  );
}

/** `of` names what the links belong to, so a screen reader hears "Code, Swamp" instead of "Code". */
export function Links({ items, of }: { items: readonly { name: string; href: string }[]; of?: string }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-5">
      {items.map((l) => (
        <li key={l.href}>
          <a href={l.href}>
            {l.name}
            {of ? <span className="sr-only">, {of}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Contact() {
  return (
    <Section title="Contact">
      <div className="space-y-5">
        <p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <Links items={links} />
      </div>
    </Section>
  );
}
