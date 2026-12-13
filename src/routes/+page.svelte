<script lang="ts">
  import cartoon from "#assets/fkrauthan-cartoon.jpg?enhanced";
  import Layout from "#lib/components/Layout.svelte";
  import { homePageGraph } from "#lib/seo/schema.ts";

  import styles from "#lib/styles/index.module.css";
</script>

{#snippet TechnologyListItem(title: string)}
  <li class={[styles.list__item, "xl:pl-3"]}>{title}</li>
{/snippet}

{#snippet headerContent()}
  <div class="flex h-full flex-col justify-center py-12">
    <div class="flex w-full flex-col items-center self-center px-4 sm:flex-row sm:px-0 md:w-5/6 xl:w-2/3">
      <div class="w-full py-12 text-center sm:w-1/2 sm:px-8 sm:text-left">
        <h1 class="mb-6 text-2xl tracking-wide text-yellow-500">
          Welcome:{" "}
          <span class="tracking font-bold tracking-widest text-gray-800 dark:text-gray-400">and hello</span>
        </h1>
        <h2 class="text-4xl font-bold tracking-widest">I speak...</h2>
        <span class={[styles.container, "text-browngray my-6 block text-2xl font-light"]}>
          <ul class={styles.list}>
            {@render TechnologyListItem("English")}
            {@render TechnologyListItem("German")}
            {@render TechnologyListItem("Rust")}
            {@render TechnologyListItem("Kotlin/Java")}
            {@render TechnologyListItem("JavaScript")}
            {@render TechnologyListItem("PHP")}
            {@render TechnologyListItem("Kubernetes/Docker")}
          </ul>
        </span>
        <p class="text-4xl font-bold tracking-widest">...what about you!</p>
      </div>
      <div class="w-full sm:w-1/2">
        <enhanced:img
          src={cartoon}
          alt="Portrait of Florian Krauthan"
          class="rounded-full"
          fetchpriority="high"
          loading="eager"
        />
      </div>
    </div>
  </div>
  <div class="flex w-full flex-row justify-center pb-12">
    <a
      href="/about-me"
      class="dark:hover:border-red hover:border-red mx-2 rounded-full bg-yellow-500 px-10 py-2 text-center text-lg shadow-md hover:bg-yellow-100 dark:bg-yellow-600 dark:hover:bg-yellow-500"
    >
      Get to know me
    </a>

    <a
      href="/projects"
      class="dark:hover:border-red hover:border-red mx-2 rounded-full bg-yellow-500 px-10 py-2 text-center text-lg shadow-md hover:bg-yellow-100 dark:bg-yellow-600 dark:hover:bg-yellow-500"
    >
      See what I can do
    </a>
  </div>
{/snippet}

<Layout
  pageTitle="Welcome"
  pageDescription="Florian Krauthan, a Vancouver-based software developer who loves to eat, breathe, and sleep technology to make the world a better place."
  jsonLd={homePageGraph()}
  {headerContent}
  headerClassName={styles.header}
  hideTopNavigation
/>
