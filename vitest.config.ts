import { defineConfig } from "vitest/config";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(rootDir, "apps/web/src"),
      "@shared": path.resolve(rootDir, "src/shared")
    }
  },
  test: {
    include: [
      "apps/web/src/**/*.test.{ts,tsx}",
      "convex/**/*.test.ts"
    ],
    environmentMatchGlobs: [["apps/web/src/**/*.test.{ts,tsx}", "jsdom"]],
    setupFiles: ["./tests/setup/vitest.setup.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      include: ["apps/web/src/**/*.{ts,tsx}", "convex/**/*.ts"],
      exclude: ["**/*.test.{ts,tsx}", "**/*.d.ts"],
      thresholds: {
        lines: 70,
        functions: 70,
        branches: 60,
        statements: 70
      }
    }
  }
});
