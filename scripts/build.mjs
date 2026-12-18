import * as esbuild from "esbuild";
import { cp, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const watch = process.argv.includes("--watch");
const dist = resolve("dist");

const copySiteFiles = {
  name: "copy-site-files",
  setup(build) {
    build.onEnd(async (result) => {
      if (result.errors.length) return;
      await mkdir(dist, { recursive: true });
      await cp("index.html", resolve(dist, "index.html"));
      await cp("public", dist, { recursive: true });
    });
  },
};

const options = {
  entryPoints: ["main.jsx"],
  outfile: "dist/assets/app.js",
  bundle: true,
  loader: { ".svg": "file" },
  format: "esm",
  jsx: "automatic",
  minify: !watch,
  sourcemap: watch,
  define: {
    __PROFILE_URL__: JSON.stringify(process.env.VERCEL_FRONTEND_BUILD === "true" ? "/static/portfolio/profile.png" : "./profile.png"),
    __STATIC_HOST__: JSON.stringify(process.env.STATIC_HOST === "true"),
    "process.env.NODE_ENV": JSON.stringify(watch ? "development" : "production"),
  },
  plugins: [copySiteFiles],
};

if (watch) {
  const context = await esbuild.context(options);
  await context.watch();
  console.log("Watching React files. Start Django to view the site.");
} else {
  await esbuild.build(options);
}