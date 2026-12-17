// Requests every outside link in content/site.ts and fails if one is broken.
// Add --live to also check that each page of the published site loads.
import * as site from "../content/site.ts";

const LIVE = "https://lohithkumar.com";
const ATTEMPTS = 3;

// Some sites refuse automated requests. That says nothing about the link, so it is a warning.
// Our own pages must never refuse, so there it counts as broken.
const REFUSED = new Set([401, 403, 429, 999]);

const found = JSON.stringify(site).match(/https?:\/\/[^"\\]+/g) ?? [];
const outside = new Set(found.filter((url) => !url.startsWith(site.siteUrl)));
if (outside.size === 0) throw new Error("Found no outside links in content/site.ts, so there is nothing to check.");

const own = process.argv.includes("--live") ? ["/", ...site.pages.map((p) => p.path)].map((path) => LIVE + path) : [];

async function check(url: string): Promise<{ url: string; result: "ok" | "refused" | "broken"; detail: string }> {
  let detail = "";
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    if (attempt > 1) await new Promise((done) => setTimeout(done, attempt * 2000));
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
      await response.body?.cancel();
      detail = String(response.status);
      if (response.ok) return { url, result: "ok", detail };
      if (REFUSED.has(response.status) && !own.includes(url)) return { url, result: "refused", detail };
    } catch (error) {
      const { message, cause } = error as Error;
      detail = cause instanceof Error ? `${message}: ${cause.message}` : message;
    }
  }
  return { url, result: "broken", detail };
}

const results = await Promise.all([...outside, ...own].map(check));
for (const { url, result, detail } of results) console.log(`${result.padEnd(8)}${url} (${detail})`);

const broken = results.filter((r) => r.result === "broken");
console.log(`\n${results.length} links checked, ${broken.length} broken`);
if (broken.length > 0) process.exit(1);
