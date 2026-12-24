import { POST } from "./app/api/enquire/route";

export default {
  async fetch(request: Request, env: { ASSETS: { fetch(request: Request): Promise<Response> } }) {
    if (new URL(request.url).pathname !== "/api/enquire") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return new Response(null, { status: 405, headers:{Allow:"POST"} });
    return POST(request);
  },
};
