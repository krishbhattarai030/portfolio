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
  external: ["/cursor.svg"],
  format: "esm",
  jsx: "automatic",
  minify: !watch,
  sourcemap: watch,
  define: {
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