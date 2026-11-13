/**
 * @oryn/browser — Browser SDK for Oryn
 *
 * Re-exports the core OrynClient and all types.
 * In the browser you can simply:
 *
 *   import { OrynClient } from "@oryn/browser";
 *   const client = new OrynClient();
 *   const results = await client.search({ contentType: "vision", limit: 10 });
 */

export { OrynClient } from "../../common/client";
export type { OrynClientConfig } from "../../common/client";
export * from "../../common/types";
