import { GET as rssGet } from "@utils/rss";
import type { APIContext } from "astro";

export const GET = (context: APIContext) => rssGet(context, "vi");
