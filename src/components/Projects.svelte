<script lang="ts">
  import ProjectModal from './ProjectModal.svelte';
  import { reveal } from '../lib/actions';
  import type { Project } from '../lib/types';
  import { t } from '../lib/i18n';

  let { repos = [], loading = true }: { repos: Project[]; loading: boolean } = $props();

  let selectedProject = $state<Project | null>(null);
  let isModalOpen = $state(false);
  let activeFilter = $state<string>('All');
  let imageErrors = $state<Record<string, boolean>>({});
  let portraitImages = $state<Record<string, boolean>>({});

  function handleImageError(name: string) {
    imageErrors[name] = true;
  }

  function detectPortrait(node: HTMLImageElement, name: string) {
    function check() {
      if (node.naturalHeight > node.naturalWidth * 1.2) {
        portraitImages[name] = true;
      }
    }
    if (node.complete && node.naturalWidth > 0) {
      check();
    } else {
      node.addEventListener('load', check, { once: true });
    }
    return {
      destroy() {
        node.removeEventListener('load', check);
      }
    };
  }

  let categories = $derived([
    { key: 'All', label: $t('projects.cat.all') },
    { key: 'Full Stack', label: $t('projects.cat.fullstack') },
    { key: 'IoT & Embedded', label: $t('projects.cat.iot') },
    { key: 'Android & Mobile', label: $t('projects.cat.android') },
    { key: 'Open Source', label: $t('projects.cat.opensource') }
  ]);

  let filteredRepos = $derived.by(() => {
    if (activeFilter === 'All') return repos;
    if (activeFilter === 'Open Source') return repos.filter((r) => !r.isPrivate);
    return repos.filter((r) => r.categories?.includes(activeFilter));
  });

  function openModal(project: Project) {
    selectedProject = project;
    isModalOpen = true;
  }

  function closeModal() {
    isModalOpen = false;
    setTimeout(() => (selectedProject = null), 250);
  }
</script>

<section id="projects" class="relative w-full py-24 sm:py-32 z-10 scroll-mt-24">
  <div class="w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 flex flex-col gap-12">
    <!-- Header -->
    <div
      use:reveal={{ y: 24, duration: 0.8 }}
      class="flex flex-col xl:flex-row xl:items-end justify-between gap-6 border-b border-[var(--color-border)] pb-8"
    >
      <div class="flex flex-col gap-3 max-w-xl">
        <h2 class="bolder-title font-black text-[var(--color-ink-primary)] tracking-[-0.03em]">
          {$t('projects.title')}
        </h2>
        <p class="text-[var(--color-ink-secondary)] text-sm sm:text-base leading-relaxed font-sans font-normal max-w-xl pl-4 border-l border-[var(--color-accent-600)]">
          {$t('projects.desc')}
        </p>
      </div>

      <!-- Responsive Segmented Filter Rail -->
      <div
        role="group"
        aria-label="Filter projects by category"
        class="flex flex-wrap items-center border border-[var(--color-border)] bg-[var(--color-surface-overlay)] p-1 gap-1 max-w-full self-start xl:self-end shrink-0"
      >
        {#each categories as category}
          <button
            type="button"
            onclick={() => (activeFilter = category.key)}
            aria-pressed={activeFilter === category.key}
            class="px-3.5 py-2 min-h-[44px] text-xs font-mono font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer {activeFilter === category.key ? 'bg-[var(--color-accent-600)] text-white' : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)] hover:bg-[var(--color-surface)]'}"
          >
            {category.label}
          </button>
        {/each}
      </div>
    </div>

    {#if loading}
      <div class="flex items-center justify-center py-24">
        <div class="flex items-center gap-3 text-[var(--color-accent-700)] text-lg font-medium">
          {$t('projects.loading')}
        </div>
      </div>
    {:else if filteredRepos.length === 0}
      <div class="text-center py-20 text-[var(--color-ink-secondary)] text-base font-mono">
        {$t('projects.noProjects')} "{activeFilter}".
      </div>
    {:else}
      <!-- Structured List of Projects -->
      <div class="flex flex-col gap-8 sm:gap-10 w-full">
        {#each filteredRepos as repo}
          <article class="group relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 border border-[var(--color-border)] bg-[var(--color-surface-overlay)] p-6 sm:p-8 hover:border-[var(--color-ink-primary)] transition-colors duration-200 items-center">
            <div class="lg:col-span-5 w-full">
              <div class="relative w-full aspect-video overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
                {#if repo.screenshot && !imageErrors[repo.name]}
                  {#if portraitImages[repo.name]}
                    <div
                      class="absolute inset-0 bg-cover bg-top blur-xl opacity-35 scale-110 pointer-events-none"
                      style="background-image: url('{repo.screenshot}')"
                      aria-hidden="true"
                    ></div>
                  {/if}
                  <div class="relative w-full h-full flex justify-center items-start overflow-hidden">
                    <img
                      src={repo.screenshot}
                      alt="{repo.name} preview"
                      loading="lazy"
                      decoding="async"
                      onerror={() => handleImageError(repo.name)}
                      use:detectPortrait={repo.name}
                      class={portraitImages[repo.name] ? 'h-[300%] w-auto max-w-none object-contain object-top' : 'w-full h-full object-cover'}
                    />
                  </div>
                {:else}
                  <!-- Architectural Schematic Fallback for Headless / CLI Projects -->
                  <div class="w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[var(--color-surface)] bg-developer-grid relative select-none overflow-hidden">
                    <div class="relative z-10 flex items-center justify-between text-xs font-mono tracking-wider text-[var(--color-ink-secondary)] uppercase border-b border-[var(--color-border)] pb-2">
                      <div class="flex items-center gap-2">
                        <span class="inline-block w-1.5 h-1.5 bg-[var(--color-accent-600)]" aria-hidden="true"></span>
                        <span class="font-bold text-[var(--color-ink-primary)]">SYS.SCHEMATIC</span>
                      </div>
                      <span class="text-xs text-[var(--color-ink-muted)] font-bold">{$t('projects.schematicBadge')}</span>
                    </div>

                    <div class="relative z-10 flex flex-col items-center justify-center gap-2 my-auto py-1 text-center">
                      <div class="w-10 h-10 border border-[var(--color-border)] bg-[var(--color-surface-overlay)] flex items-center justify-center text-[var(--color-accent-700)]">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" aria-hidden="true">
                          <polyline points="4 17 10 11 4 5"></polyline>
                          <line x1="12" y1="19" x2="20" y2="19"></line>
                        </svg>
                      </div>
                      <div class="flex flex-col gap-0.5 font-mono">
                        <span class="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-primary)]">
                          {$t('projects.schematicTitle')}
                        </span>
                        <span class="text-xs text-[var(--color-ink-secondary)]">
                          {$t('projects.schematicDesc')}
                        </span>
                      </div>
                    </div>

                    <div class="relative z-10 flex items-center justify-between text-xs font-mono text-[var(--color-ink-secondary)] pt-2 border-t border-[var(--color-border)]">
                      <span class="truncate max-w-[70%]">REF: {repo.name}</span>
                      <span class="text-[var(--color-accent-700)] font-semibold">[DAEMON]</span>
                    </div>
                  </div>
                {/if}
              </div>
            </div>

            <div class="lg:col-span-7 flex flex-col justify-between h-full gap-4 sm:gap-5 min-w-0">
              <div class="flex flex-col gap-2">
                <div class="flex items-center justify-between gap-4 flex-wrap">
                  <h3 class="text-xl sm:text-2xl font-extrabold font-mono text-[var(--color-ink-primary)] break-words">
                    {repo.name}
                  </h3>
                  {#if repo.language}
                    <span class="text-xs font-mono text-[var(--color-accent-700)] font-bold">[{repo.language}]</span>
                  {/if}
                </div>
                <p class="text-[var(--color-ink-secondary)] text-sm sm:text-base font-sans leading-relaxed line-clamp-3">
                  {repo.description || ''}
                </p>
              </div>

              {#if repo.techStack}
                <div class="flex flex-wrap gap-2 text-xs font-mono">
                  {#each repo.techStack as tech}
                    <span class="px-2.5 py-1 bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-ink-primary)] font-medium">
                      {tech}
                    </span>
                  {/each}
                </div>
              {/if}

              <div class="flex flex-wrap items-center gap-3 pt-1 font-mono">
                <button
                  type="button"
                  onclick={() => openModal(repo)}
                  class="px-6 py-2.5 min-h-[44px] bg-[var(--color-accent-600)] hover:bg-[var(--color-accent-700)] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  [{$t('projects.viewDetails')}]
                </button>
                {#if !repo.isPrivate && repo.html_url}
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="px-5 py-2.5 min-h-[44px] flex items-center border border-[var(--color-border)] text-[var(--color-ink-primary)] hover:bg-[var(--color-surface)] text-xs uppercase tracking-wider transition-colors font-semibold"
                  >
                    [{$t('projects.viewCode')}]
                  </a>
                {/if}
              </div>
            </div>
          </article>
        {/each}
      </div>
    {/if}
  </div>
</section>

<ProjectModal project={selectedProject} isOpen={isModalOpen} onclose={closeModal} />

<style>
  .bolder-title {
    font-size: clamp(2rem, 4.5vw, 3.375rem);
    line-height: 1.05;
  }
</style>
