<script lang="ts">
  import profileData from '../data/profile.json';
  import { t } from '../lib/i18n';

  const currentYear = new Date().getFullYear();

  function scrollToTop() {
    if (typeof window !== 'undefined') {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }
</script>

<footer class="border-t border-[var(--color-border)] bg-[var(--color-surface-overlay)] z-10 relative text-sm text-[var(--color-ink-secondary)]">
  <div class="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 py-12 flex flex-col gap-8">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--color-border)] pb-8">
      <div>
        <div class="text-xs font-mono uppercase tracking-[0.2em] text-[var(--color-ink-muted)] mb-2">
          {profileData.title}
        </div>
        <div class="text-2xl sm:text-3xl font-extrabold text-[var(--color-ink-primary)] tracking-[-0.025em] leading-none font-mono">
          {profileData.fullName}
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <a
          href={profileData.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          class="px-4 py-2.5 min-h-[44px] flex items-center border border-[var(--color-border)] hover:border-[var(--color-ink-primary)] text-[var(--color-ink-primary)] hover:bg-[var(--color-surface)] font-mono text-xs uppercase tracking-wider transition-colors"
        >
          GitHub
        </a>
        <a
          href={profileData.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          class="px-4 py-2.5 min-h-[44px] flex items-center border border-[var(--color-border)] hover:border-[var(--color-ink-primary)] text-[var(--color-ink-primary)] hover:bg-[var(--color-surface)] font-mono text-xs uppercase tracking-wider transition-colors"
        >
          LinkedIn
        </a>
        <a
          href={`mailto:${profileData.contact.email}`}
          class="px-4 py-2.5 min-h-[44px] flex items-center border border-[var(--color-border)] hover:border-[var(--color-ink-primary)] text-[var(--color-ink-primary)] hover:bg-[var(--color-surface)] font-mono text-xs uppercase tracking-wider transition-colors"
        >
          Email
        </a>
        <button
          type="button"
          onclick={scrollToTop}
          class="px-4 py-2.5 min-h-[44px] bg-[var(--color-ink-primary)] text-white hover:bg-[var(--color-accent-700)] font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
        >
          &uarr; {$t('footer.backToTop')}
        </button>
      </div>
    </div>

    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs text-[var(--color-ink-secondary)]">
      <span>&copy; {currentYear} {profileData.fullName}</span>
      <span>{$t('footer.builtWith')}</span>
    </div>
  </div>
</footer>
