// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { ConfigEnv, PluginOption } from "vite";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const pagesBase = process.env.GH_PAGES_BASE || "/";

const baseConfig = defineConfig({
  ...(isGitHubPages
    ? {
        nitro: false,
        vite: {
          base: pagesBase,
        },
        tanstackStart: {
          spa: { enabled: true },
        },
      }
    : {
        tanstackStart: {
          // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
          // nitro/vite builds from this
          server: { entry: "server" },
        },
      }),
});

function stripTsconfigPathsPlugin(plugins: PluginOption[] | undefined): PluginOption[] | undefined {
  if (!plugins) return plugins;
  return plugins
    .map((plugin) => (Array.isArray(plugin) ? stripTsconfigPathsPlugin(plugin) : plugin))
    .filter(
      (plugin) =>
        !(plugin && typeof plugin === "object" && "name" in plugin && plugin.name === "vite-tsconfig-paths"),
    );
}

export default async (env: ConfigEnv) => {
  const config = await baseConfig(env);
  return {
    ...config,
    plugins: stripTsconfigPathsPlugin(config.plugins),
    resolve: {
      ...config.resolve,
      tsconfigPaths: true,
    },
  };
};
