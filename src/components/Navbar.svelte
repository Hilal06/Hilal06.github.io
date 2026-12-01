<script lang="ts">
  import { onMount } from 'svelte';
  import ResumeModal from './ResumeModal.svelte';
  import { t, currentLang, setLanguage } from '../lib/i18n';

  let showResumeModal = $state(false);
  let isMobileMenuOpen = $state(false);
  let activeSection = $state<string>('projects');

  let navLinks = $derived([
    { id: 'projects', name: $t('nav.projects'), href: '#projects' },
    { id: 'about', name: $t('nav.about'), href: '#about' },
    { id: 'skills', name: $t('nav.skills'), href: '#skills' },
    { id: 'contact', name: $t('nav.contact'), href: '#contact' }
  ]);

  onMount(() => {
    const ids = ['projects', 'about', 'skills', 'contact'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeSection = entry.target.id;
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
    );

    for (const section of sections) observer.observe(section);

    return () => observer.disconnect();
  });
</script>

<header class="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-6xl">
  <nav
    aria-label="Primary navigation"
    class="relative flex items-center justify-between px-5 sm:px-8 py-3 bg-[var(--color-surface-overlay)]/95 border border-[var(--color-border)] shadow-sm backdrop-blur-md"
  >
    <!-- Wordmark -->
    <a
      href="#hero"
      class="flex items-center gap-2 font-mono font-extrabold text-base sm:text-lg text-[var(--color-ink-primary)] tracking-wider uppercase shrink-0 min-h-[44px]"
    >
      <span class="text-[var(--color-accent-700)] font-bold" aria-hidden="true">&gt;</span>
      <span>HILAL06</span>
    </a>

    <!-- Desktop Navigation Links -->
    <div class="hidden md:flex items-center gap-7 font-mono text-xs">
      {#each navLinks as link}
        <a
          href={link.href}
          aria-current={activeSection === link.id ? 'location' : undefined}
          class="nav-link uppercase tracking-wider font-semibold cursor-pointer py-2 {activeSection === link.id ? 'nav-link-active' : ''}"
        >
          {link.name}
        </a>
      {/each}
    </div>

    <!-- Desktop Utility Group -->
    <div class="hidden md:flex items-center gap-3 shrink-0">
      <div
        role="group"
        aria-label="Language switcher"
        class="flex items-center p-0.5 bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-mono"
      >
        <button
          type="button"
          onclick={() => setLanguage('en')}
          aria-pressed={$currentLang === 'en'}
          class="px-3 py-1.5 min-h-[36px] transition-colors cursor-pointer {$currentLang === 'en' ? 'bg-[var(--color-ink-primary)] text-white font-bold' : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)]'}"
          aria-label="Switch to English"
        >
          EN
        </button>
        <button
          type="button"
          onclick={() => setLanguage('id')}
          aria-pressed={$currentLang === 'id'}
          class="px-3 py-1.5 min-h-[36px] transition-colors cursor-pointer {$currentLang === 'id' ? 'bg-[var(--color-ink-primary)] text-white font-bold' : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)]'}"
          aria-label="Switch to Indonesian"
        >
          ID
        </button>
      </div>

      <button
        type="button"
        onclick={() => (showResumeModal = true)}
        class="px-5 py-2 min-h-[40px] text-xs font-mono font-bold uppercase tracking-wider text-white bg-[var(--color-accent-600)] hover:bg-[var(--color-accent-700)] border border-[var(--color-accent-700)] cursor-pointer transition-colors duration-150"
      >
        {$t('nav.resume')}
      </button>
    </div>

    <!-- Mobile Controls -->
    <div class="flex items-center gap-2 md:hidden shrink-0">
      <div
        role="group"
        aria-label="Language switcher"
        class="flex items-center p-0.5 bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-mono"
      >
        <button
          type="button"
          onclick={() => setLanguage('en')}
          aria-pressed={$currentLang === 'en'}
          aria-label="Switch to English"
          class="px-2.5 py-1.5 min-h-[38px] min-w-[38px] transition-colors cursor-pointer {$currentLang === 'en' ? 'bg-[var(--color-ink-primary)] text-white font-bold' : 'text-[var(--color-ink-secondary)]'}"
        >
          EN
        </button>
        <button
          type="button"
          onclick={() => setLanguage('id')}
          aria-pressed={$currentLang === 'id'}
          aria-label="Switch to Indonesian"
          class="px-2.5 py-1.5 min-h-[38px] min-w-[38px] transition-colors cursor-pointer {$currentLang === 'id' ? 'bg-[var(--color-ink-primary)] text-white font-bold' : 'text-[var(--color-ink-secondary)]'}"
        >
          ID
        </button>
      </div>

      <button
        type="button"
        onclick={() => (isMobileMenuOpen = !isMobileMenuOpen)}
        aria-expanded={isMobileMenuOpen}
        aria-controls="mobile-nav-menu"
        class="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-[var(--color-ink-primary)] border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-raised)] cursor-pointer"
        aria-label="Toggle navigation menu"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          {#if isMobileMenuOpen}
            <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          {:else}
            <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
          {/if}
        </svg>
      </button>
    </div>
  </nav>

  <!-- Mobile Dropdown Menu -->
  {#if isMobileMenuOpen}
    <div
      id="mobile-nav-menu"
      class="md:hidden mt-2 p-3 bg-[var(--color-surface-overlay)] border border-[var(--color-border)] shadow-md flex flex-col gap-1.5"
    >
      {#each navLinks as link}
        <a
          href={link.href}
          onclick={() => (isMobileMenuOpen = false)}
          aria-current={activeSection === link.id ? 'location' : undefined}
          class="px-4 py-3 min-h-[44px] flex items-center text-sm font-mono font-semibold transition-colors {activeSection === link.id ? 'bg-[var(--color-surface)] text-[var(--color-accent-700)] border-l-2 border-[var(--color-accent-700)]' : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)] hover:bg-[var(--color-surface)]'}"
        >
          {link.name}
        </a>
      {/each}
      <div class="h-px bg-[var(--color-border)] my-1"></div>
      <button
        type="button"
        onclick={() => {
          isMobileMenuOpen = false;
          showResumeModal = true;
        }}
        class="w-full py-3 min-h-[44px] text-sm font-mono font-bold uppercase tracking-wider text-white bg-[var(--color-accent-600)] hover:bg-[var(--color-accent-700)] transition-colors text-center cursor-pointer"
      >
        {$t('nav.resume')}
      </button>
    </div>
  {/if}
</header>

<ResumeModal isOpen={showResumeModal} onclose={() => (showResumeModal = false)} pdfUrl="./resume.pdf" />

<style>
  .nav-link {
    position: relative;
    color: var(--color-ink-secondary);
    transition: color 150ms ease;
  }
  .nav-link:hover,
  .nav-link-active {
    color: var(--color-ink-primary);
  }
  .nav-link::after {
    content: '';
    position: absolute;
    bottom: 2px;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: var(--color-accent-600);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 150ms ease;
  }
  .nav-link:hover::after,
  .nav-link-active::after {
    transform: scaleX(1);
  }
</style>
