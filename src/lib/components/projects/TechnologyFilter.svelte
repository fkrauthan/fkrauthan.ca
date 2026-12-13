<script lang="ts">
  import type { BaseTechnology } from "#lib/types.ts";

  let {
    technologies,
    activeTechnology = "",
  }: {
    technologies: BaseTechnology[];
    activeTechnology?: string;
  } = $props();
</script>

{#snippet TechnologyFilterOption(slug: string, name: string)}
  {@const isActive = slug === activeTechnology}
  {@const urlSuffix = !slug ? "" : `/${slug}`}
  <li class="inline-block">
    <a
      href={`/projects${urlSuffix}`}
      class={[
        "block px-4 py-1 text-center text-lg",
        "rounded-md hover:bg-yellow-100 dark:hover:bg-yellow-500",
        isActive && "bg-yellow-300 dark:bg-yellow-600",
      ]}
    >
      {name}
    </a>
  </li>
{/snippet}

{#snippet Separator()}
  <li class="inline-block">
    <div class="px-2 py-1 text-center text-lg text-gray-400">&bull;</div>
  </li>
{/snippet}

<div class="text-center">
  <ul class="space-x-2 md:space-x-3 lg:space-x-4">
    {@render TechnologyFilterOption("", "All")}

    {@render Separator()}

    {@render TechnologyFilterOption("active", "Active")}
    {@render TechnologyFilterOption("past", "Past")}

    {@render Separator()}

    {#each technologies as { slug, name }}
      {@render TechnologyFilterOption(slug, name)}
    {/each}
  </ul>
</div>
