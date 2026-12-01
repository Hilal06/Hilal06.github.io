<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import ScrollTrigger from 'gsap/ScrollTrigger';
  import type { GitHubProfile } from '../lib/types';
  import profileData from '../data/profile.json';
  import ResumeModal from './ResumeModal.svelte';
  import { t } from '../lib/i18n';

  let { profile = null }: { profile?: GitHubProfile | null } = $props();

  let bgRef: HTMLDivElement | undefined = $state();
  let showResumeModal = $state(false);
  let avatarSrc = $state<string>(profileData.avatarUrl);

  $effect(() => {
    avatarSrc = profile?.avatar_url || profileData.avatarUrl;
  });

  let baseText = $derived($t('hero.greeting'));
  let nameText = $derived(profileData.fullName);

  let hrBadges = $derived([
    { label: $t('hero.locationLabel'), value: $t('hero.locationValue') },
    { label: $t('hero.degreeLabel'), value: $t('hero.degreeValue') },
    { label: $t('hero.specialtyLabel'), value: $t('hero.specialtyValue') }
  ]);

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!bgRef) return;
      gsap.to(bgRef, {
        y: '12vh',
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    return () => mm.revert();
  });
</script>

<section
  id="hero"
  class="relative w-full min-h-[calc(100dvh-2rem)] flex flex-col items-center justify-center overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20"
>
  <div class="absolute inset-0 z-0 overflow-hidden pointer-events-none" bind:this={bgRef} aria-hidden="true">
    <div
      class="absolute top-[-10%] left-[-10%] w-[55%] h-[55%] opacity-70"
      style="background: radial-gradient(circle, rgba(217, 78, 40, 0.08) 0%, transparent 70%);"
    ></div>
  </div>

  <div class="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
    <div class="flex flex-col items-start text-left flex-1 max-w-2xl">
      <h1 class="text-4xl sm:text-5xl xl:text-[3.75rem] font-extrabold tracking-[-0.025em] text-[var(--color-ink-primary)] mb-6 leading-[1.08]">
        <span>{baseText}</span><span class="text-[var(--color-ink-secondary)] sm:whitespace-nowrap">{nameText}</span>
      </h1>

      <div class="p-5 bg-[var(--color-surface)] border border-[var(--color-border)] mb-6 max-w-xl">
        <p class="text-sm sm:text-base text-[var(--color-ink-secondary)] leading-relaxed font-sans font-normal">
          {$t('hero.bio')}
        </p>
      </div>

      <div class="flex flex-wrap justify-start gap-2.5 mb-8 font-mono">
        {#each hrBadges as item}
          <div class="px-3 py-1.5 bg-[var(--color-surface)] border border-[var(--color-border)] text-xs flex items-center gap-2">
            <span class="text-[var(--color-accent-700)] font-bold">{item.label}:</span>
            <span class="text-[var(--color-ink-primary)] font-medium">{item.value}</span>
          </div>
        {/each}
      </div>

      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
        <button
          type="button"
          onclick={() => (showResumeModal = true)}
          class="w-full sm:w-auto px-7 py-3.5 min-h-[44px] bg-[var(--color-accent-600)] hover:bg-[var(--color-accent-700)] text-white border border-[var(--color-accent-700)] font-mono font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-colors duration-150"
        >
          <span>{$t('hero.viewResume')}</span>
        </button>
        <a
          href="#projects"
          class="w-full sm:w-auto px-7 py-3.5 min-h-[44px] bg-[var(--color-surface-overlay)] hover:bg-[var(--color-surface)] text-[var(--color-ink-primary)] border border-[var(--color-border)] font-mono font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-colors duration-150"
        >
          <span>{$t('hero.exploreProjects')}</span>
        </a>
      </div>
    </div>

    <!-- Right side profile & architectural config card -->
    <div class="w-full lg:w-[460px] flex-shrink-0 flex flex-col gap-5">
      <div class="border border-[var(--color-border)] bg-[var(--color-surface-overlay)] p-4 flex items-center gap-4">
        <div class="w-16 h-16 overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border)] shrink-0">
          <img
            src={avatarSrc}
            alt={profileData.fullName}
            width="64"
            height="64"
            onerror={() => (avatarSrc = profileData.avatarUrl)}
            class="w-full h-full object-cover"
          />
        </div>

        <div class="flex flex-col text-left min-w-0">
          <p class="text-base font-extrabold text-[var(--color-ink-primary)] tracking-tight truncate">
            {profileData.fullName}
          </p>
          <p class="text-xs text-[var(--color-accent-700)] font-mono font-semibold mt-0.5">
            {$t('hero.terminalTitle')}
          </p>
          <p class="text-xs font-mono text-[var(--color-ink-secondary)] mt-1">
            BACKEND // IOT SYSTEMS
          </p>
        </div>
      </div>

      <!-- Light-mode architectural configuration block -->
      <div class="font-mono text-left border border-[var(--color-border)] bg-[var(--color-surface-overlay)]">
        <div class="px-4 py-2.5 bg-[var(--color-surface)] border-b border-[var(--color-border)] flex items-center justify-between text-xs">
          <div class="flex items-center gap-2 font-bold text-[var(--color-ink-primary)]">
            <span class="w-2 h-2 bg-[var(--color-accent-600)] inline-block" aria-hidden="true"></span>
            <span>hilal.config.ts</span>
          </div>
          <span class="text-xs font-semibold text-[var(--color-status-ok)]">[READY]</span>
        </div>

        <div class="p-5 text-xs leading-relaxed text-[var(--color-ink-primary)] space-y-1.5 overflow-x-auto">
          <div>
            <span class="text-[var(--color-accent-700)] font-bold">export const</span>
            <span class="font-bold"> developer</span>
            <span class="text-[var(--color-ink-muted)]"> = &#123;</span>
          </div>
          <div class="pl-4">
            <span class="text-[var(--color-ink-secondary)]">name:</span>
            <span class="text-[var(--color-accent-700)] font-medium"> "{profileData.fullName}"</span>,
          </div>
          <div class="pl-4">
            <span class="text-[var(--color-ink-secondary)]">focus:</span>
            <span class="text-[var(--color-accent-700)] font-medium"> "Backend &amp; Embedded IoT"</span>,
          </div>
          <div class="pl-4">
            <span class="text-[var(--color-ink-secondary)]">stack:</span>
            <span class="text-[var(--color-ink-primary)] font-medium"> ["Rust", "Spring Boot", "Laravel", "ESP32"]</span>,
          </div>
          <div class="pl-4">
            <span class="text-[var(--color-ink-secondary)]">status:</span>
            <span class="text-[var(--color-status-ok)] font-semibold"> "Open to Offers"</span>
          </div>
          <div class="text-[var(--color-ink-muted)]">&#125;;</div>
        </div>

        <div class="px-4 py-2.5 bg-[var(--color-surface)] border-t border-[var(--color-border)] text-xs flex items-center justify-between gap-3">
          <a
            href={profileData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-2 text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)] transition-colors truncate"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true" class="shrink-0 text-[var(--color-accent-700)]">
              <line x1="6" y1="3" x2="6" y2="15"></line>
              <circle cx="18" cy="6" r="3"></circle>
              <circle cx="6" cy="18" r="3"></circle>
              <path d="M18 9a9 9 0 0 1-9 9"></path>
            </svg>
            <span class="truncate">github.com/Hilal06</span>
          </a>
          <span class="text-[var(--color-status-ok)] font-semibold shrink-0">main</span>
        </div>
      </div>
    </div>
  </div>
</section>

<ResumeModal isOpen={showResumeModal} onclose={() => (showResumeModal = false)} pdfUrl="./resume.pdf" />
