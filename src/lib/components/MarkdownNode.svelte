<script lang="ts">
  import type { MarkdownNode } from "#lib/types.ts";

  import Self from "./MarkdownNode.svelte";

  let { node }: { node: MarkdownNode } = $props();

  const children = $derived(node.children ?? []);

  const handledTypes = [
    "root",
    "paragraph",
    "emphasis",
    "heading",
    "text",
    "strong",
    "blockquote",
    "list",
    "link",
    "listItem",
    "inlineCode",
  ];

  $effect(() => {
    if (!handledTypes.includes(node.type)) {
      console.warn("Unhandled node type", node);
    }
  });
</script>

{#if node.type === "root"}
  {#each children as child}<Self node={child} />{/each}
{:else if node.type === "paragraph"}
  <p>
    {#each children as child}<Self node={child} />{/each}
  </p>
{:else if node.type === "emphasis"}
  <em>
    {#each children as child}<Self node={child} />{/each}
  </em>
{:else if node.type === "heading"}
  <svelte:element this={`h${node.depth ?? 2}`}>
    {#each children as child}<Self node={child} />{/each}
  </svelte:element>
{:else if node.type === "text"}
  {node.value}
{:else if node.type === "strong"}
  <strong>
    {#each children as child}<Self node={child} />{/each}
  </strong>
{:else if node.type === "blockquote"}
  <blockquote
    class="quote my-6 border-l-4 border-gray-500 bg-gray-100 p-4 text-gray-600 italic dark:bg-zinc-800 dark:text-gray-300"
  >
    {#each children as child}<Self node={child} />{/each}
  </blockquote>
{:else if node.type === "list"}
  <ul>
    {#each children as child}<Self node={child} />{/each}
  </ul>
{:else if node.type === "link"}
  {#if node.url?.startsWith("/")}
    <a href={node.url} class="font-normal hover:text-gray-400">
      {#each children as child}<Self node={child} />{/each}
    </a>
  {:else}
    <a href={node.url} target="_blank" rel="noreferrer" class="font-normal hover:text-gray-400">
      {#each children as child}<Self node={child} />{/each}
    </a>
  {/if}
{:else if node.type === "listItem"}
  <li>
    {#each children as child}<Self node={child} />{/each}
  </li>
{:else if node.type === "inlineCode"}
  <code>{node.value}</code>
{:else}
  {#each children as child}<Self node={child} />{/each}
{/if}
