import { globSync } from "node:fs";
import { basename, dirname } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import type { AstroIntegration } from "astro";
import { defineConfig } from "astro/config";
import { fonts } from "./src/fonts";

/** Gives every folder in src/sites its own address, so each business stays self-contained. */
function businessRoutes(): AstroIntegration {
  return {
    name: "business-routes",
    hooks: {
      "astro:config:setup": ({ injectRoute }) => {
        for (const page of globSync("src/sites/*/index.astro")) {
          injectRoute({ pattern: `/${basename(dirname(page))}`, entrypoint: `./${page}` });
        }
      },
    },
  };
}

/** Set by scripts/sites/review.ts to build one shop alone, without copying everyone's pictures. */
const only = process.env["SHOP"];

export default defineConfig({
  ...(only && { outDir: `./.builds/${only}`, publicDir: "./.builds/no-pictures" }),
  site: "https://devmustafa03.github.io",
  base: "/new-year-gifts",
  trailingSlash: "always",
  integrations: [businessRoutes()],
  vite: { plugins: [tailwindcss()] },
  fonts,
});
