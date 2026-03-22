import { run } from "./shared.ts";

export default {
  fetch() {
    run();
    return new Response("Check Wrangler console");
  },
};
