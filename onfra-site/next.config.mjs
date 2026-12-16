/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pages of the earlier site, so old links still lead somewhere useful.
  async redirects() {
    return [
      ["/skills", "/docs/connect"],
      ["/pricing", "/docs/payments"],
      ["/stats", "/"],
      ["/themes", "/"],
      ["/docs/install", "/docs/connect"],
      ["/docs/agents", "/docs/connect"],
      ["/docs/agents/a2a", "/docs/connect"],
      ["/docs/x402", "/docs/payments"],
      ["/docs/rest-api", "/docs/tools"],
      ["/docs/schemas", "/docs/tools"],
      ["/docs/signals", "/docs/tools"],
      ["/docs/lenders", "/docs/tools"],
      ["/docs/onchain", "/docs"],
      ["/.well-known/agent.json", "/.well-known/agent-registration.json"],
      ["/.well-known/agent-card.json", "/.well-known/agent-registration.json"],
    ].map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;
