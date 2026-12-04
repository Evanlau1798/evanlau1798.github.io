import type { APIRoute } from 'astro';
import { GET as getLlmsTxt } from './llms.txt';

export const GET: APIRoute = async (context) => {
  const res = await getLlmsTxt(context);
  const body = await res.text();
  return new Response(body, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
