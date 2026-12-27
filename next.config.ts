import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

// The Writing link appears once an article is published; `npm run dev` also
// counts drafts so they can be previewed.
function hasWriting() {
  const dir = path.join(process.cwd(), "content", "writing");
  if (!fs.existsSync(dir)) return false;
  const articles = fs.readdirSync(dir).filter((f) => /^[a-z0-9][a-z0-9-]*\.md$/.test(f));
  if (process.env.NODE_ENV === "development") return articles.length > 0;
  return articles.some((f) => !/^draft:\s*true\s*$/m.test(fs.readFileSync(path.join(dir, f), "utf8").split("\n---")[0]));
}

// The Leak Desk artifact is hosted on claude.ai (it calls Claude live via the
// artifact runtime, which only exists there). The sysconf subdomain points at it.
const LEAK_DESK_ARTIFACT = "https://claude.ai/artifact/JsoaPTLBPqDa55DBSRPxMR";

// Flip this to `false` if the artifact is ever taken down or unshared on Claude.
//   true  -> sysconf.pidoxy.com redirects straight to the artifact (instant shortlink)
//   false -> sysconf.pidoxy.com serves the branded /sysconf fallback page instead,
//            so visitors never hit a raw Claude 404.
// One-line change: set to false, commit, push to v2. Vercel redeploys Production.
const ARTIFACT_AVAILABLE = true;

const SYSCONF_HOST = { type: "host" as const, value: "sysconf.pidoxy.com" };

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: { NEXT_PUBLIC_HAS_WRITING: hasWriting() ? "1" : "" },
  images: {
    // Serve AVIF/WebP at card size instead of the original JPEG/PNG.
    formats: ["image/avif", "image/webp"],
    // Next 16 only serves qualities listed here (default is just [75]).
    qualities: [70, 75, 80],
    // YouTube thumbnails rarely change; cache the optimized copies for 30 days.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: "https", hostname: "img.youtube.com", pathname: "/vi/**" },
      // Project and talk images live on the Cloudinary CDN, not in /public.
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "/pidoxy/**" },
    ],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/fonts/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      {
        // Static images in /public: cache a day, revalidate in the background for a
        // week. Short enough that replacing a headshot/portrait still shows up fast.
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico)",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  async redirects() {
    // Press and awards now live on About (redesign, 2026-10).
    const retired = [
      { source: "/press", destination: "/about#press", permanent: true },
      { source: "/awards", destination: "/about#honours", permanent: true },
    ];
    if (!ARTIFACT_AVAILABLE) return retired;
    return [
      {
        source: "/:path*",
        has: [SYSCONF_HOST],
        destination: LEAK_DESK_ARTIFACT,
        permanent: false,
      },
      ...retired,
    ];
  },
  async rewrites() {
    if (ARTIFACT_AVAILABLE) return [];
    // Serve the on-site fallback page for every path on the subdomain,
    // keeping the sysconf.pidoxy.com URL in the address bar.
    return {
      beforeFiles: [
        {
          source: "/:path*",
          has: [SYSCONF_HOST],
          destination: "/sysconf",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
