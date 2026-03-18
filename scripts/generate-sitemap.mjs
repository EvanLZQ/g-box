import fs from "node:fs";
import path from "node:path";

const domain = "https://golf-box.ca";
const routes = [
  "/",
  "/models",
  "/customization",
  "/use-cases",
  "/gallery",
  "/faq",
  "/contact"
];

const now = new Date().toISOString();

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${domain}${r}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${r === "/" ? "1.0" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const out = path.resolve("public", "sitemap.xml");
fs.writeFileSync(out, xml, "utf8");
console.log("✅ sitemap.xml generated:", out);
