import { describe, expect, it } from "vitest";
import { mcpAddressOf } from "@/features/identity/model/connected-agent";

describe("mcpAddressOf", () => {
  it.each([
    ["the API's own address", "https://api.canja.pt", "https://api.canja.pt/mcp"],
    ["the API's address ending in a slash", "https://api.canja.pt/", "https://api.canja.pt/mcp"],
    ["a path on Console's own origin", "/api", "https://console.canja.pt/api/mcp"],
    ["no address, Console's own origin", undefined, "https://console.canja.pt/mcp"],
  ])("is /mcp after %s", (_, apiUrl, address) => {
    // when
    const mcp = mcpAddressOf(apiUrl, "https://console.canja.pt");

    // then
    expect(mcp).toBe(address);
  });
});
