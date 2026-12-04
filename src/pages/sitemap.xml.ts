import type { APIRoute } from 'astro';
import { SITE } from '../data/profile';

export const GET: APIRoute = () => {
  const routes = ['/', '/zh-TW/'];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map((route) => `  <url><loc>${new URL(route, SITE.url).toString()}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
