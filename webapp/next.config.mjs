import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

// The lessons live in ../data/generated_pages, outside this app, and are read from disk
// when a page is requested. Next.js only ships files it is told about, so the tracing root
// moves up to the repository and the lessons and graphs are listed explicitly.
const appDir = dirname(fileURLToPath(import.meta.url));
const repoDir = join(appDir, '..');

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: repoDir,
  turbopack: { root: repoDir },
  outputFileTracingIncludes: {
    '/**': ['../data/generated_pages/**/*.md', './public/maths.json', './public/science.json'],
  },
};

export default nextConfig;
