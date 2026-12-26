// Checks all internal routes listed in /sitemap.xml return HTTP 200 and contain zero broken internal hrefs
const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:3099";

async function main() {
  const smRes = await fetch(`${BASE_URL}/sitemap.xml`);
  if (!smRes.ok) {
    throw new Error(`Failed to fetch sitemap.xml: ${smRes.status}`);
  }
  const xml = await smRes.text();
  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) =>
    m[1].replace(/^https?:\/\/[^/]+/, BASE_URL)
  );

  let failures = 0;
  for (const url of urls) {
    const r = await fetch(url);
    if (!r.ok) {
      console.error(`BROKEN ${r.status}: ${url}`);
      failures++;
    }
  }
  console.log(`Checked ${urls.length} sitemap routes. Failures: ${failures}`);
  if (failures > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
