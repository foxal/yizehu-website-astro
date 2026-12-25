import type { APIRoute } from "astro";
import css from "../../../styles/legacy.css?raw";
import { url } from "../../../lib/paths";
// Production emits the original compiled Jekyll stylesheet byte-for-byte.
// Only absolute local URLs need the project prefix in the isolated preview.
export const GET: APIRoute = () =>
  new Response(
    css.replace(/url\((\/[^)]+)\)/g, (_, asset) => "url(" + url(asset) + ")"),
    { headers: { "Content-Type": "text/css; charset=utf-8" } },
  );
