import { onRequestGet, onRequestPost } from "./store.js";

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === "/api/store") {
      if (request.method === "GET") return onRequestGet({ request, env });
      if (request.method === "POST") return onRequestPost({ request, env });
      return new Response("Method not allowed", { status: 405 });
    }
    return env.ASSETS.fetch(request);
  },
};
