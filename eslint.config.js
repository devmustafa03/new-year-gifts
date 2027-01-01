import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores([".astro/", "**/.taste-skill/", "data/", "dist/"]),
  js.configs.recommended,
  tseslint.configs.strict,
  astro.configs.recommended,
);
