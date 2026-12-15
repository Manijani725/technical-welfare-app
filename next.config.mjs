// Static export for GitHub Pages. NEXT_PUBLIC_BASE_PATH is "/<repository-name>" on GitHub Pages.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export default {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true }
};
