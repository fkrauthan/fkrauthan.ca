<script lang="ts">
  import type { Snippet } from "svelte";

  let { title, children }: { title: string; children?: Snippet } = $props();
</script>

<div class="mb-12 px-2 text-lg font-light">
  <h2 class="mb-4 text-xl font-semibold">{title}</h2>
  {@render children?.()}
</div>
