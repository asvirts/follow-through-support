import { WorkerEntrypoint } from "cloudflare:workers";

export default class extends WorkerEntrypoint {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.hostname === "www.followthroughapp.net") {
      url.hostname = "followthroughapp.net";
      return Response.redirect(url.toString(), 301);
    }
    return this.env.ASSETS.fetch(request);
  }
}
