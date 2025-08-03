import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts", "cli/index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  external: ["react"],
});
