<script lang="ts">
  import { fade, fly } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';
  import type { Project } from '../lib/types';
  import { t } from '../lib/i18n';

  let { project = null, isOpen = false, onclose }: { project: Project | null; isOpen: boolean; onclose?: () => void } = $props();

  let selectedImage = $state<string>('');
  let isPreviewOpen = $state<boolean>(false);
  let modalRef = $state<HTMLElement | null>(null);
  let previouslyFocusedElement: HTMLElement | null = null;
  let imageError = $state<boolean>(false);
  let isPortrait = $state<boolean>(false);

  const fadeDuration = $derived(prefersReducedMotion.current ? 0 : 220);
  const flyDuration = $derived(prefersReducedMotion.current ? 0 : 300);

  let gallery = $derived(project?.images?.length ? project.images : project?.screenshot ? [project.screenshot] : []);
  let currentIndex = $derived(gallery.indexOf(selectedImage));

  $effect(() => {
    if (project) {
      selectedImage = project.images?.[0] || project.screenshot || '';
      imageError = false;
      isPortrait = false;
    }
  });

  function selectImage(img: string) {
    selectedImage = img;
    imageError = false;
    isPortrait = false;
  }

  function stepGallery(delta: number) {
    if (gallery.length <= 1) return;
    const idx = currentIndex === -1 ? 0 : currentIndex;
    const nextIdx = (idx + delta + gallery.length) % gallery.length;
    selectImage(gallery[nextIdx]);
  }

  function handleImageLoad(event: Event) {
    const img = event.currentTarget as HTMLImageElement;
    isPortrait = img.naturalHeight > img.naturalWidth * 1.2;
  }

  function close() {
    isPreviewOpen = false;
    onclose?.();
  }

  function handleKeydown(event: KeyboardEvent) {
    if (!isOpen) return;

    if (event.key === 'Escape') {
      if (isPreviewOpen) {
        isPreviewOpen = false;
      } else {
        close();
      }
      return;
    }

    if (event.key === 'ArrowLeft' && gallery.length > 1) {
      event.preventDefault();
      stepGallery(-1);
      return;
    }

    if (event.key === 'ArrowRight' && gallery.length > 1) {
      event.preventDefault();
      stepGallery(1);
      return;
    }

    if (event.key === 'Tab' && modalRef) {
      const focusables = modalRef.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  $effect(() => {
    if (typeof window !== 'undefined') {
      if (isOpen) {
        previouslyFocusedElement = document.activeElement as HTMLElement;
        document.body.style.overflow = 'hidden';
        setTimeout(() => modalRef?.focus(), 40);
      } else {
        document.body.style.overflow = '';
        previouslyFocusedElement?.focus();
      }
    }
  });
</script>

<svelte:window onkeydown={handleKeydown} />

{#if isOpen && project}
  <div
    class="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
    role="presentation"
    data-lenis-prevent
    onwheel={(e) => e.stopPropagation()}
    ontouchmove={(e) => e.stopPropagation()}
    transition:fade={{ duration: fadeDuration, easing: cubicOut }}
  >
    <div
      class="absolute inset-0 bg-[var(--color-ink-primary)]/60 backdrop-blur-sm"
      onclick={close}
      onkeydown={(e) => e.key === 'Enter' && close()}
      role="button"
      tabindex="0"
      aria-label={$t('modal.close')}
    ></div>

    <div
      bind:this={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      tabindex="-1"
      class="relative w-full max-w-5xl max-h-[88vh] bg-[var(--color-surface-overlay)] border border-[var(--color-border)] shadow-xl overflow-hidden flex flex-col z-10 my-auto outline-none"
      data-lenis-prevent
      transition:fly={{ y: prefersReducedMotion.current ? 0 : 28, duration: flyDuration, easing: cubicOut }}
    >
      <!-- Header Bar -->
      <div class="flex items-center justify-between gap-3 px-5 sm:px-6 py-3 bg-[var(--color-surface)] border-b border-[var(--color-border)] shrink-0">
        <div class="flex items-center gap-2 shrink-0" aria-hidden="true">
          <span class="w-2.5 h-2.5 bg-[var(--color-accent-300)]"></span>
          <span class="w-2.5 h-2.5 bg-[var(--color-accent-500)]"></span>
          <span class="w-2.5 h-2.5 bg-[var(--color-accent-700)]"></span>
        </div>

        <div class="flex items-center gap-2 px-3 py-1 bg-[var(--color-surface-overlay)] border border-[var(--color-border)] text-xs font-mono text-[var(--color-ink-secondary)] max-w-xs sm:max-w-md truncate">
          <span class="text-[var(--color-accent-700)] font-bold" aria-hidden="true">&gt;</span>
          <span class="truncate">
            {project.isPrivate || !project.html_url ? `private://${project.name}` : project.html_url}
          </span>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <span class="hidden sm:inline text-xs font-mono text-[var(--color-ink-muted)]">[ESC]</span>
          <button
            type="button"
            onclick={close}
            class="p-2 min-h-[40px] min-w-[40px] flex items-center justify-center hover:bg-[var(--color-surface-raised)] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)] transition-colors cursor-pointer"
            aria-label={$t('modal.close')}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      <!-- Main Body Container -->
      <div class="flex flex-col md:flex-row flex-grow overflow-y-auto overscroll-contain" data-lenis-prevent>
        <!-- Left: Image & Gallery Section -->
        <div class="w-full md:w-1/2 lg:w-7/12 bg-[var(--color-surface)] p-5 sm:p-6 flex flex-col gap-4 border-b md:border-b-0 md:border-r border-[var(--color-border)] shrink-0">
          <div class="relative w-full {isPortrait ? 'aspect-[4/3] max-h-[460px]' : 'aspect-video'} overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface-overlay)] group">
            {#if selectedImage && !imageError}
              {#key selectedImage}
                <button
                  type="button"
                  class="absolute inset-0 w-full h-full cursor-zoom-in outline-none flex items-center justify-center bg-[var(--color-surface-raised)]"
                  onclick={() => (isPreviewOpen = true)}
                  aria-label={$t('modal.expandPreview')}
                >
                  <img
                    src={selectedImage}
                    alt="{project.name} screenshot"
                    decoding="async"
                    onload={handleImageLoad}
                    onerror={() => (imageError = true)}
                    class="w-full h-full {isPortrait ? 'object-contain p-2' : 'object-cover'}"
                  />
                  <div class="absolute inset-x-0 bottom-0 p-2.5 bg-[var(--color-ink-primary)]/85 text-white flex items-center justify-center gap-2 font-mono text-xs opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      <line x1="11" y1="8" x2="11" y2="14"></line>
                      <line x1="8" y1="11" x2="14" y2="11"></line>
                    </svg>
                    <span>{$t('modal.expandPreview')}</span>
                  </div>
                </button>
              {/key}

              {#if gallery.length > 1}
                <button
                  type="button"
                  onclick={() => stepGallery(-1)}
                  aria-label={$t('modal.prevImage')}
                  class="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[var(--color-surface-overlay)]/95 border border-[var(--color-border)] text-[var(--color-ink-primary)] hover:bg-[var(--color-accent-600)] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  onclick={() => stepGallery(1)}
                  aria-label={$t('modal.nextImage')}
                  class="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[var(--color-surface-overlay)]/95 border border-[var(--color-border)] text-[var(--color-ink-primary)] hover:bg-[var(--color-accent-600)] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  &rarr;
                </button>
              {/if}
            {:else}
              <!-- Architectural Schematic Fallback -->
              <div class="w-full h-full flex flex-col justify-between p-5 bg-[var(--color-surface)] bg-developer-grid relative select-none overflow-hidden">
                <div class="relative z-10 flex items-center justify-between text-xs font-mono tracking-wider text-[var(--color-ink-secondary)] uppercase border-b border-[var(--color-border)] pb-2">
                  <div class="flex items-center gap-2">
                    <span class="inline-block w-1.5 h-1.5 bg-[var(--color-accent-600)]" aria-hidden="true"></span>
                    <span class="font-bold text-[var(--color-ink-primary)]">SYS.SCHEMATIC</span>
                  </div>
                  <span class="text-xs font-bold">{$t('projects.schematicBadge')}</span>
                </div>

                <div class="relative z-10 flex flex-col items-center justify-center gap-2.5 my-auto py-2 text-center">
                  <div class="w-12 h-12 border border-[var(--color-border)] bg-[var(--color-surface-overlay)] flex items-center justify-center text-[var(--color-accent-700)]">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" aria-hidden="true">
                      <polyline points="4 17 10 11 4 5"></polyline>
                      <line x1="12" y1="19" x2="20" y2="19"></line>
                    </svg>
                  </div>
                  <div class="flex flex-col gap-1 font-mono">
                    <span class="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-primary)]">
                      {$t('projects.schematicTitle')}
                    </span>
                    <span class="text-xs text-[var(--color-ink-secondary)] max-w-xs leading-normal">
                      {$t('projects.schematicDesc')}
                    </span>
                  </div>
                </div>

                <div class="relative z-10 flex items-center justify-between text-xs font-mono text-[var(--color-ink-secondary)] pt-2 border-t border-[var(--color-border)]">
                  <span class="truncate max-w-[65%]">REF: {project.name}</span>
                  <span class="text-[var(--color-accent-700)] font-semibold">[DAEMON]</span>
                </div>
              </div>
            {/if}
          </div>

          <!-- Thumbnails Carousel Bar -->
          {#if gallery.length > 1}
            <div class="flex gap-2.5 overflow-x-auto pb-1">
              {#each gallery as img, idx}
                <button
                  type="button"
                  onclick={() => selectImage(img)}
                  aria-label="Screenshot {idx + 1}"
                  aria-current={selectedImage === img ? 'true' : undefined}
                  class="flex-shrink-0 outline-none overflow-hidden transition-opacity cursor-pointer"
                >
                  <img
                    src={img}
                    alt="{project.name} thumbnail {idx + 1}"
                    loading="lazy"
                    decoding="async"
                    class="w-20 h-14 object-cover border-2 block {selectedImage === img ? 'border-[var(--color-accent-600)] opacity-100' : 'border-[var(--color-border)] opacity-70 hover:opacity-100'}"
                  />
                </button>
              {/each}
            </div>
          {/if}
        </div>

        <!-- Right: Details Section -->
        <div class="p-6 sm:p-8 flex-grow flex flex-col gap-6 overflow-y-auto overscroll-contain bg-[var(--color-surface-overlay)]" data-lenis-prevent>
          <div class="flex flex-col gap-2">
            <div class="flex items-center gap-2.5 flex-wrap">
              {#if project.isPrivate !== undefined}
                <span class="px-3 py-1 text-xs font-mono uppercase tracking-wider font-bold border {project.isPrivate ? 'bg-[var(--color-status-err-bg)] text-[var(--color-status-err)] border-[var(--color-status-err-border)]' : 'bg-[var(--color-accent-50)] text-[var(--color-accent-700)] border-[var(--color-accent-200)]'}">
                  {project.isPrivate ? $t('modal.privateRepo') : $t('modal.publicRepo')}
                </span>
              {/if}
              {#if project.language}
                <span class="flex items-center gap-2 text-xs font-mono text-[var(--color-accent-700)] font-semibold px-3 py-1 border border-[var(--color-accent-200)] bg-[var(--color-accent-50)]">
                  <span class="w-2 h-2 bg-[var(--color-accent-700)] inline-block" aria-hidden="true"></span>
                  {project.language}
                </span>
              {/if}
            </div>

            <h3 id="project-modal-title" class="text-2xl sm:text-3xl font-extrabold text-[var(--color-ink-primary)] font-mono tracking-[-0.02em] break-words">
              {project.name}
            </h3>
          </div>

          <div class="w-full h-px bg-[var(--color-border)]"></div>

          <div class="flex flex-col gap-2">
            <h4 class="text-xs font-mono tracking-wider uppercase text-[var(--color-accent-700)] font-bold">
              {$t('modal.overview')}
            </h4>
            <p class="text-[var(--color-ink-secondary)] text-sm sm:text-base leading-relaxed font-sans">
              {project.longDescription || project.description}
            </p>
          </div>

          {#if project.features && project.features.length > 0}
            <div class="flex flex-col gap-3">
              <h4 class="text-xs font-mono tracking-wider uppercase text-[var(--color-accent-700)] font-bold">
                {$t('modal.keyFeatures')}
              </h4>
              <ul class="space-y-2.5">
                {#each project.features as feature}
                  <li class="flex items-start gap-3 text-xs sm:text-sm text-[var(--color-ink-secondary)] leading-normal">
                    <span class="text-[var(--color-accent-700)] font-mono shrink-0 mt-0.5" aria-hidden="true">&gt;</span>
                    <span>{feature}</span>
                  </li>
                {/each}
              </ul>
            </div>
          {/if}

          {#if project.techStack && project.techStack.length > 0}
            <div class="flex flex-col gap-2">
              <h4 class="text-xs font-mono tracking-wider uppercase text-[var(--color-accent-700)] font-bold">
                {$t('modal.techStack')}
              </h4>
              <div class="flex flex-wrap gap-2">
                {#each project.techStack as tech}
                  <span class="px-3 py-1 bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-mono text-[var(--color-ink-primary)] font-medium">
                    {tech}
                  </span>
                {/each}
              </div>
            </div>
          {/if}

          <div class="mt-auto pt-6 border-t border-[var(--color-border)] flex items-center gap-4 flex-wrap">
            {#if project.isPrivate || !project.html_url}
              <button
                type="button"
                disabled
                class="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] text-xs sm:text-sm font-mono font-medium cursor-not-allowed border border-[var(--color-border)]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
                  <rect x="3" y="11" width="18" height="11"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                {$t('modal.privateBtn')}
              </button>
            {:else}
              <a
                href={project.html_url}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-7 py-3 min-h-[44px] bg-[var(--color-accent-600)] hover:bg-[var(--color-accent-700)] text-white font-mono font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
                {$t('modal.viewRepo')} &rarr;
              </a>
            {/if}
          </div>
        </div>
      </div>
    </div>
  </div>

  {#if isPreviewOpen}
    <div
      class="fixed inset-0 z-[210] flex items-center justify-center bg-[var(--color-ink-primary)]/90 backdrop-blur-md p-4 sm:p-8"
      transition:fade={{ duration: fadeDuration }}
    >
      <button
        type="button"
        class="absolute inset-0 w-full h-full cursor-zoom-out outline-none"
        onclick={() => (isPreviewOpen = false)}
        aria-label={$t('modal.close')}
      ></button>

      <button
        type="button"
        onclick={() => (isPreviewOpen = false)}
        class="absolute top-4 right-4 z-50 p-3 min-h-[44px] min-w-[44px] flex items-center justify-center bg-[var(--color-surface-overlay)] text-[var(--color-ink-primary)] hover:bg-[var(--color-accent-600)] hover:text-white border border-[var(--color-border)] transition-colors cursor-pointer"
        aria-label={$t('modal.close')}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>

      <img
        src={selectedImage}
        alt="{project.name} full screen"
        class="relative max-w-full max-h-full object-contain z-10 shadow-2xl border border-[var(--color-border)]"
        transition:fly={{ y: prefersReducedMotion.current ? 0 : 16, duration: flyDuration, easing: cubicOut }}
      />
    </div>
  {/if}
{/if}
