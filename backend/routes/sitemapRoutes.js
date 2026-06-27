import express from "express";
import Product from "../models/productModel.js";

const router = express.Router();

const BASE_URL = process.env.SITE_URL || "https://shopx.com";

router.get("/sitemap.xml", async (req, res) => {
  try {
    const products = await Product.find({}, "_id name image updatedAt").lean();

    const staticPages = [
      { loc: `${BASE_URL}/`,         changefreq: "daily",   priority: "1.0", lastmod: new Date().toISOString().split("T")[0] },
      { loc: `${BASE_URL}/shop`,     changefreq: "daily",   priority: "0.9", lastmod: new Date().toISOString().split("T")[0] },
      { loc: `${BASE_URL}/login`,    changefreq: "monthly", priority: "0.4", lastmod: null },
      { loc: `${BASE_URL}/register`, changefreq: "monthly", priority: "0.4", lastmod: null },
    ];

    const staticUrls = staticPages
      .map(
        (page) => `
  <url>
    <loc>${page.loc}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
    ${page.lastmod ? `<lastmod>${page.lastmod}</lastmod>` : ""}
  </url>`
      )
      .join("");

    const productUrls = products
      .map((p) => {
        const lastmod = p.updatedAt
          ? new Date(p.updatedAt).toISOString().split("T")[0]
          : new Date().toISOString().split("T")[0];
        const imageUrl = p.image?.startsWith("http")
          ? p.image
          : `${BASE_URL}${p.image}`;

        return `
  <url>
    <loc>${BASE_URL}/product/${p._id}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
    <lastmod>${lastmod}</lastmod>
    <image:image>
      <image:loc>${imageUrl}</image:loc>
      <image:title>${escapeXml(p.name)}</image:title>
    </image:image>
  </url>`;
      })
      .join("");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${staticUrls}
${productUrls}
</urlset>`;

    res.setHeader("Content-Type", "application/xml");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.status(200).send(xml);
  } catch (error) {
    console.error("Sitemap generation error:", error);
    res.status(500).send("Error generating sitemap");
  }
});

router.get("/robots.txt", (req, res) => {
  const content = `User-agent: *
Allow: /
Allow: /shop
Allow: /product/
Allow: /login
Allow: /register

# Block private user pages
Disallow: /profile
Disallow: /user-orders
Disallow: /shipping
Disallow: /placeorder
Disallow: /order/
Disallow: /cart

# Block admin pages
Disallow: /admin/

# Block API endpoints
Disallow: /api/

Sitemap: ${BASE_URL}/sitemap.xml
`;

  res.setHeader("Content-Type", "text/plain");
  res.status(200).send(content);
});

function escapeXml(str = "") {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export default router;
