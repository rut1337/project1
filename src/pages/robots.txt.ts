import { company } from "../data/site.js";

export const prerender = true;

export function GET() {
  const body = `User-agent: *
Allow: /

Host: ${company.siteUrl.replace("https://", "")}
Sitemap: ${company.siteUrl}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
