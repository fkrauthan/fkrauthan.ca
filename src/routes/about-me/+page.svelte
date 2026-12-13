<script lang="ts">
  import type { Component } from "svelte";
  import HomeOutline from "~icons/ion/home-outline";
  import LogoGithub from "~icons/ion/logo-github";
  import LogoLinkedin from "~icons/ion/logo-linkedin";
  import LogoMastodon from "~icons/ion/logo-mastodon";
  import LogoStackoverflow from "~icons/ion/logo-stackoverflow";
  import LogoXing from "~icons/ion/logo-xing";
  import MailOutline from "~icons/ion/mail-outline";

  import profilePicture from "#assets/fkrauthan.jpg?enhanced";
  import { EDUCATION, LANGUAGES, PROFILE, SKILL_GROUPS, SOCIAL_LINKS } from "#assets/profile.ts";
  import ActivePill from "#lib/components/ActivePill.svelte";
  import Layout from "#lib/components/Layout.svelte";
  import SectionHeader from "#lib/components/resume/SectionHeader.svelte";
  import SidebarEntry from "#lib/components/resume/sidebar/SidebarEntry.svelte";
  import SidebarLinkEntry from "#lib/components/resume/sidebar/SidebarLinkEntry.svelte";
  import SidebarSection from "#lib/components/resume/sidebar/SidebarSection.svelte";
  import SkillList from "#lib/components/resume/SkillList.svelte";
  import SkillListItem from "#lib/components/resume/SkillListItem.svelte";
  import WorkEntry from "#lib/components/resume/work/WorkEntry.svelte";
  import { aboutMeGraph } from "#lib/seo/schema.ts";

  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();

  const SOCIAL_ICONS: Record<string, Component> = {
    GitHub: LogoGithub,
    StackOverflow: LogoStackoverflow,
    LinkedIn: LogoLinkedin,
    Xing: LogoXing,
    Mastodon: LogoMastodon,
  };
</script>

{#snippet SkillsSection()}
  <ul class="list-none space-y-1">
    {#each SKILL_GROUPS as group}
      <SkillList title={group.category}>
        {#each group.items as item}
          <SkillListItem title={item} />
        {/each}
      </SkillList>
    {/each}
  </ul>
{/snippet}

{#snippet HobbiesSection(sidebar: boolean)}
  {@const ulClassName = sidebar ? "pl-6" : ""}
  <ul>
    <li>Flying single-engine planes</li>
    <li>Biking</li>
    <li>Sailing</li>
    <li>Windsurfing</li>

    <li>Skiing</li>
    <li>Programming</li>
    <li>3D Printing</li>
    <li>Reading fiction books</li>

    <li>
      Playing video games
      <ul class={ulClassName}>
        <li>Battlefield</li>
        <li>Rainbow Six Siege</li>
        <li>many more...</li>
      </ul>
    </li>
  </ul>
{/snippet}

{#snippet Sidebar(label: string)}
  <div
    id="sidebar"
    class="w-full bg-linear-to-b from-yellow-400 via-pink-900 to-purple-50 p-8 md:max-w-md dark:from-yellow-800 dark:via-pink-800 dark:to-purple-700"
  >
    <div class="mb-12 px-2">
      <div class="mx-auto mb-2 w-48">
        <enhanced:img
          src={profilePicture}
          alt="Profile Picture"
          class="mx-auto mb-2 w-48 rounded-full"
          loading="lazy"
        />
      </div>

      <h1 class="mb-2 text-center text-3xl font-semibold">{PROFILE.name}</h1>
      <h2 class="text-center text-xl font-light">{label || "Full-Stack Developer"}</h2>
    </div>

    <SidebarSection title="Contact">
      <SidebarEntry IconComponent={MailOutline}>
        <a href={`mailto:${PROFILE.email}`} class="hover:text-gray-700">{PROFILE.email}</a>
      </SidebarEntry>
      <SidebarEntry IconComponent={HomeOutline}>
        <div>
          <p>{PROFILE.location.city}</p>
          <p>{PROFILE.location.region}</p>
        </div>
      </SidebarEntry>
    </SidebarSection>

    <SidebarSection title="On the Web">
      {#each SOCIAL_LINKS as link}
        <SidebarLinkEntry IconComponent={SOCIAL_ICONS[link.network]} title={link.title} href={link.url} />
      {/each}
    </SidebarSection>

    <SidebarSection title="Skills &amp; Tools">
      {@render SkillsSection()}
    </SidebarSection>

    <SidebarSection title="Education">
      <div class="space-y-1">
        {#each EDUCATION as entry}
          <div>
            <h3 class="font-semibold">{entry.degree}</h3>
            <p>{entry.period} {entry.institution}</p>
          </div>
        {/each}
      </div>
    </SidebarSection>

    <SidebarSection title="Languages">
      {#each LANGUAGES as entry}
        <h3 class="font-semibold">{entry.language}</h3>
        <p>{entry.fluency}</p>
      {/each}
    </SidebarSection>

    <div class="hidden md:block">
      <SidebarSection title="Hobbies">
        {@render HobbiesSection(true)}
      </SidebarSection>
    </div>
  </div>
{/snippet}

{#snippet MainSection(work: PageData["work"], volunteer: PageData["volunteer"])}
  <div class="content w-full p-6 sm:p-12">
    <div id="profile" class="prose dark:prose-invert max-w-none">
      <SectionHeader title="Profile" />

      <p>
        I&apos;m a self-taught engineer and Software Engineering Manager at Warner Music Group, where I lead teams
        building scalable systems for the digital supply chain. Even in a leadership role, I remain deeply
        hands-on—working across frontends, backends, infrastructure, and personal projects in TypeScript, Python, Rust,
        and Kotlin/Java.
      </p>
      <p>
        I&apos;m passionate about clean architecture, great developer and user experiences, and continuously exploring
        new technologies to build useful tools and solve real-world problems.
      </p>
    </div>
    <hr class="mt-8 mb-12" />
    <div id="experience" class="prose dark:prose-invert">
      <SectionHeader title="Experience" />

      {#each work as { company, website, isCurrent, roles }}
        <WorkEntry {company} {website} {roles} {isCurrent} />
      {/each}
    </div>

    <hr class="mt-8 mb-12" />

    <div id="projects" class="prose dark:prose-invert">
      <SectionHeader title="Volunteer Work" />
      <div class="mb-16">
        <ul>
          {#each volunteer as { organization, position, summary, isCurrent }}
            <li>
              <strong>{position} @ {organization}</strong>
              <ActivePill active={isCurrent} />
              <p style="margin-top: 0;">{summary}</p>
            </li>
          {/each}
        </ul>
      </div>
    </div>

    <div class="block md:hidden">
      <hr class="mt-8 mb-12" />

      <div id="projects" class="prose dark:prose-invert max-w-none">
        <SectionHeader title="Hobbies" />

        {@render HobbiesSection(false)}
      </div>
    </div>
  </div>
{/snippet}

<Layout
  pageTitle="About Me"
  pageDescription="Learn more about Florian Krauthan, including his background, skills, and interests."
  jsonLd={aboutMeGraph(data.currentPosition)}
>
  <div class="flex flex-col shadow-2xl md:m-12 md:my-8 md:flex-row-reverse">
    {@render Sidebar(data.label)}
    {@render MainSection(data.work, data.volunteer)}
  </div>
</Layout>
