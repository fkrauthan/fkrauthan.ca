<script lang="ts">
  import type { Snippet } from "svelte";
  import CloseOutline from "~icons/ion/close-outline";
  import MenuOutline from "~icons/ion/menu-outline";

  import ThemedIcon from "./ThemedIcon.svelte";
  import ThemeSwitcher from "./ThemeSwitcher.svelte";

  let {
    content,
    headerClassName,
    hideTopNavigation = false,
  }: {
    content?: Snippet;
    headerClassName?: string;
    hideTopNavigation?: boolean;
  } = $props();

  let showMobileMenu = $state(false);
  function onMenuToggle() {
    showMobileMenu = !showMobileMenu;
  }
</script>

{#snippet MenuLink(route: string, title: string)}
  <a
    href={route}
    class="block w-full py-2 text-lg font-bold text-gray-800 no-underline hover:text-yellow-600 sm:inline sm:w-auto sm:py-1 sm:pr-4 sm:text-center dark:text-gray-300 dark:hover:text-yellow-400"
  >
    {title}
  </a>
{/snippet}

<header class={["header w-full", content && "min-h-screen", "flex flex-col justify-between", headerClassName]}>
  <nav
    class="flex w-full flex-col items-center justify-between bg-transparent px-4 py-1 shadow sm:flex-row sm:px-6 sm:shadow-none"
  >
    <div
      class="flex-no-wrap flex w-full flex-row items-center justify-between self-start sm:w-auto sm:flex-none sm:self-center"
    >
      <a href="/" class="mb-3 h-5 text-2xl font-semibold no-underline">Florian Krauthan</a>
      <ThemeSwitcher class="block sm:hidden" />

      {#if !hideTopNavigation}
        <button
          id="menuBtn"
          class="hamburger block focus:outline-none sm:hidden"
          type="button"
          onclick={onMenuToggle}
          aria-label="Show Menu"
        >
          {#if !showMobileMenu}<ThemedIcon component={MenuOutline} width="28px" height="30px" />{/if}
          {#if showMobileMenu}<ThemedIcon component={CloseOutline} width="28px" height="30px" />{/if}
        </button>
      {/if}
    </div>
    {#if !hideTopNavigation}
      <div
        id="menu"
        class={[
          "w-full self-end pl-5 sm:w-auto sm:self-center sm:pl-0",
          !showMobileMenu && "hidden",
          "h-full flex-col items-center py-1 pb-4 sm:flex sm:flex-row sm:py-0 sm:pb-0",
        ]}
      >
        {@render MenuLink("/about-me", "About Me")}
        {@render MenuLink("/projects", "Projects")}
        {@render MenuLink("/opensource", "Open-source")}

        <ThemeSwitcher class="hidden sm:block" />
      </div>
    {/if}
    {#if hideTopNavigation}<ThemeSwitcher class="hidden sm:block" />{/if}
  </nav>

  {@render content?.()}
</header>
