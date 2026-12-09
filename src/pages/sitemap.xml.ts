import type { APIRoute } from 'astro';
import femmes from '../data/femmes.json';

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error('La propriété site doit être configurée pour générer le sitemap.');
  }

  const baseUrl = new URL(import.meta.env.BASE_URL, site).toString().replace(/\/$/, '');
  const urls = [
    baseUrl,
    `${baseUrl}/proposer/`,
    ...femmes.map((femme) => `${baseUrl}/femme/${femme.id}/`),
  ];
  const contenu = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(contenu, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
