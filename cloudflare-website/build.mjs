// Static build for Cloudflare Workers Static Assets.
// Mirrors the Muse Space client bundle config (Bun.build + Tailwind),
// outputting to ./dist with hashed assets under dist/assets/.
import { rm } from "node:fs/promises";
import { basename } from "node:path";
import tailwindPlugin from "bun-plugin-tailwind";

await rm("./dist", { force: true, recursive: true });
const result = await Bun.build({
  entrypoints: ["./index.html"],
  outdir: "./dist",
  minify: true,
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  naming: {
    asset: "assets/[name]-[hash].[ext]",
    chunk: "assets/[name]-[hash].[ext]",
    entry: "[name].[ext]",
  },
  plugins: [tailwindPlugin],
});
if (!result.success) {
  for (const log of result.logs) console.error(log);
  throw new Error("build failed");
}
// Bun emits imported-asset URLs as bare ./<name>-<hash>.<ext> while writing
// the files under assets/; re-prefix so they resolve when served statically.
const assetFiles = result.outputs.filter((o) => o.kind === "asset").map((o) => basename(o.path));
for (const output of result.outputs) {
  if (!/\.(js|css|html)$/.test(output.path)) continue;
  let text = await output.text();
  let changed = false;
  for (const name of assetFiles) {
    const bare = `./${name}`;
    if (text.includes(bare)) { text = text.split(bare).join(`./assets/${name}`); changed = true; }
  }
  if (changed) await Bun.write(output.path, text);
}
console.log(`built ${result.outputs.length} outputs to dist/`);
