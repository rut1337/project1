import { company, navigation } from "../data/site.js";
import { catalogCategories, catalogProducts } from "../data/catalog.js";

export const prerender = true;

const staticPages = navigation.map((item) => item.href);

const urls = [
  ...new Set([
    "/",
    ...staticPages,
    ...catalogCategories.map((category) => `/categories/${category.slug}`),
    ...catalogProducts.map((product) => `/products/${product.slug}`),
  ]),
];

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((path) => {
    const location = new URL(path, company.siteUrl).toString();
    return `  <url><loc>${location}</loc></url>`;
  })
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
