import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  outputFileTracingIncludes: { "/api/pdf": ["./conteudo/pdfs/**"], "/api/webhook": ["./conteudo/pdfs/**"] },
  async headers() {
    return [
      { source: "/(.*)", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "X-Frame-Options", value: "SAMEORIGIN" }] },
      { source: "/plano", headers: [{ key: "Referrer-Policy", value: "no-referrer" }, { key: "Cache-Control", value: "private, no-store" }] },
      { source: "/img/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
    ];
  },
};
export default config;
