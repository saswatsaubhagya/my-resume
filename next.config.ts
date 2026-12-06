import type { NextConfig } from "next";

// Old multi-page routes now live as sections on the single home page.
const sections = { about: "log", skills: "stack", projects: "work", resume: "log", contact: "contact" };

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(sections).map(([from, to]) => ({
      source: `/${from}`,
      destination: `/#${to}`,
      permanent: true,
    })).concat({ source: "/blog", destination: "https://blog.saswatsaubhagya.in/", permanent: true });
  },
};

export default nextConfig;
