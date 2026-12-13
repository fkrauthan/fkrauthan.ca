import adapter from "@sveltejs/adapter-static";
import { enhancedImages } from "@sveltejs/enhanced-img";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import Icons from "unplugin-icons/vite";
import { defineConfig, lazyPlugins } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    printWidth: 120,

    sortImports: true,
    sortTailwindcss: true,

    svelte: true,
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  plugins: lazyPlugins(() => [
    enhancedImages(),
    tailwindcss(),
    sveltekit({
      preprocess: vitePreprocess({ script: true }),
      adapter: adapter({
        pages: "out",
        assets: "out",
        fallback: "404.html",
        precompress: true,
        strict: true,
      }),
    }),
    Icons({ compiler: "svelte" }),
  ]),
});
