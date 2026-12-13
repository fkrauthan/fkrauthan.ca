import adapter from "@sveltejs/adapter-static";
import { enhancedImages } from "@sveltejs/enhanced-img";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import Icons from "unplugin-icons/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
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
  ],
});
