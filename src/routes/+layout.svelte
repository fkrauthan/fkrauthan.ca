<script lang="ts">
  import type { Snippet } from "svelte";

  import Plausible from "#lib/components/Plausible.svelte";

  import "../app.css";

  let { children }: { children: Snippet } = $props();
</script>

<Plausible />

{@render children()}
