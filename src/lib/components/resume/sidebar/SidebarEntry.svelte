<script lang="ts">
  import type { Component, Snippet } from "svelte";

  import ThemedIcon from "../../ThemedIcon.svelte";

  let { IconComponent, children }: { IconComponent: Component; children?: Snippet } = $props();
</script>

<div class="my-3 flex items-center">
  <ThemedIcon component={IconComponent} class="mr-4 w-6" />
  {@render children?.()}
</div>
