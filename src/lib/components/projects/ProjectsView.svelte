<script lang="ts">
  import { page } from "$app/state";

  import Layout from "#lib/components/Layout.svelte";
  import ProjectTile from "#lib/components/projects/ProjectTile.svelte";
  import TechnologyFilter from "#lib/components/projects/TechnologyFilter.svelte";
  import SectionHeader from "#lib/components/resume/SectionHeader.svelte";
  import { projectsCollectionGraph } from "#lib/seo/schema.ts";
  import type { BaseTechnology, ProjectTileData } from "#lib/types.ts";

  let {
    activeTechnology,
    technologies,
    projects,
  }: {
    activeTechnology: string;
    technologies: BaseTechnology[];
    projects: ProjectTileData[];
  } = $props();

  function getPageTitle(activeTechnology: string, technologies: BaseTechnology[]): string {
    if (!activeTechnology) {
      return "Projects";
    }

    if (activeTechnology === "active") {
      return "Active - Projects";
    } else if (activeTechnology === "past") {
      return "Past - Projects";
    } else {
      const technology = technologies.find(({ slug }) => slug === activeTechnology);
      return `${technology!.name} - Projects`;
    }
  }

  function getPageDescription(activeTechnology: string, technologies: BaseTechnology[]): string {
    if (!activeTechnology) {
      return "A collection of personal projects by Florian Krauthan spanning the full development stack.";
    }

    if (activeTechnology === "active") {
      return "A collection of active personal projects by Florian Krauthan spanning the full development stack.";
    } else if (activeTechnology === "past") {
      return "A collection of past personal projects by Florian Krauthan spanning the full development stack.";
    } else {
      const technology = technologies.find(({ slug }) => slug === activeTechnology);
      return `A collection of personal projects written in ${technology!.name}, developed from start to finish.`;
    }
  }

  function getFilterLabel(activeTechnology: string, technologies: BaseTechnology[]): string {
    if (activeTechnology === "active") {
      return "Active";
    } else if (activeTechnology === "past") {
      return "Past";
    }
    return technologies.find(({ slug }) => slug === activeTechnology)?.name ?? activeTechnology;
  }

  function getBreadcrumb(activeTechnology: string, technologies: BaseTechnology[], path: string) {
    const trail = [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
    ];
    if (activeTechnology) {
      trail.push({ name: getFilterLabel(activeTechnology, technologies), path });
    }
    return trail;
  }

  let jsonLd = $derived(
    projectsCollectionGraph({
      path: page.url.pathname,
      name: `${getPageTitle(activeTechnology, technologies)} | Florian Krauthan`,
      description: getPageDescription(activeTechnology, technologies),
      breadcrumb: getBreadcrumb(activeTechnology, technologies, page.url.pathname),
      projects,
    }),
  );
</script>

<Layout
  pageTitle={getPageTitle(activeTechnology, technologies)}
  pageDescription={getPageDescription(activeTechnology, technologies)}
  {jsonLd}
>
  <div class="flex flex-col shadow-2xl md:m-12 md:my-8">
    <div class="content w-full p-6 sm:p-12">
      <div class="prose dark:prose-invert">
        <SectionHeader title="Projects" />
      </div>

      <blockquote
        class="quote my-6 border-l-4 border-gray-500 bg-gray-100 p-4 text-gray-600 italic dark:bg-zinc-800 dark:text-gray-300"
      >
        <p>
          All projects listed below are hobby projects. To see some of my freelance work, please visit{" "}
          <a
            href="https://cogindo.net"
            target="_blank"
            rel="noopener noreferrer"
            class="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300"
          >
            cogindo.net</a
          >.
        </p>
      </blockquote>

      <div class="mt-6 mb-10">
        <TechnologyFilter {technologies} {activeTechnology} />
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {#each projects as { slug, markdown_summary, meta: { title, development_start, in_active_development, technology_base, technologies, links } } (slug)}
          <ProjectTile
            {title}
            summary={markdown_summary}
            developmentStart={development_start}
            isActive={in_active_development}
            {technologies}
            baseTechnology={technology_base}
            {links}
          />
        {/each}
      </div>
    </div>
  </div>
</Layout>
