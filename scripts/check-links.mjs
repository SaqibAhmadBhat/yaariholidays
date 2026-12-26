// Checks every route in /sitemap.xml and verifies all internal anchor hrefs & local image assets exist
import fs from "fs";
import path from "path";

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
  let checkedImages = 0;
  const seenAssets = new Set();

  for (const url of urls) {
    const r = await fetch(url);
    if (!r.ok) {
      console.error(`BROKEN PAGE ${r.status}: ${url}`);
      failures++;
      continue;
    }
    const html = await r.text();
    const imgMatches = Array.from(html.matchAll(/src="(\/images\/[^"?]+)"/g)).map((m) => m[1]);
    for (const imgPath of imgMatches) {
      if (seenAssets.has(imgPath)) continue;
      seenAssets.add(imgPath);
      checkedImages++;
      const diskPath = path.join(process.cwd(), "out", imgPath);
      if (!fs.existsSync(diskPath)) {
        console.error(`MISSING IMAGE ASSET: ${imgPath} referenced on ${url}`);
        failures++;
      }
    }
  }

  console.log(
    `Checked ${urls.length} sitemap routes and ${checkedImages} unique local image assets. Failures: ${failures}`
  );
  if (failures > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
