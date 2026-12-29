import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/core/*.tsx"],
  format: ["esm", "cjs"],
  dts: true,
  clean: false,
  minify: true,
  platform: "browser",
});
