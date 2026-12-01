<script lang="ts">
  import { fade, fly } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';
  import { t } from '../lib/i18n';

  let { isOpen = false, pdfUrl = './resume.pdf', onclose }: { isOpen: boolean; pdfUrl?: string; onclose?: () => void } = $props();

  let modalRef = $state<HTMLElement | null>(null);
  let previouslyFocusedElement: HTMLElement | null = null;

  const fadeDuration = $derived(prefersReducedMotion.current ? 0 : 220);
  const flyDuration = $derived(prefersReducedMotion.current ? 0 : 300);

  function close() {
    onclose?.();
  }

  function handleKeydown(event: KeyboardEvent) {
    if (!isOpen) return;
    if (event.key === 'Escape') {
      close();
      return;
    }
    if (event.key === 'Tab' && modalRef) {
      const focusables = modalRef.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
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

{#if isOpen}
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
      aria-labelledby="resume-modal-title"
      tabindex="-1"
      class="relative w-full max-w-5xl h-[88vh] bg-[var(--color-surface-overlay)] border border-[var(--color-border)] shadow-xl overflow-hidden flex flex-col z-10 my-auto outline-none"
      data-lenis-prevent
      transition:fly={{ y: prefersReducedMotion.current ? 0 : 28, duration: flyDuration, easing: cubicOut }}
    >
      <!-- Header -->
      <div class="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[var(--color-border)] bg-[var(--color-surface)] shrink-0">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-2.5 h-2.5 bg-[var(--color-status-ok)] shrink-0" aria-hidden="true"></div>
          <h3 id="resume-modal-title" class="text-sm sm:text-base font-bold text-[var(--color-ink-primary)] font-mono truncate">
            {$t('resume.title')}
          </h3>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="px-3.5 py-2 min-h-[44px] border border-[var(--color-border)] bg-[var(--color-surface-overlay)] hover:bg-[var(--color-surface-raised)] text-[var(--color-ink-primary)] text-xs font-mono font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors"
          >
            {$t('resume.openTab')}
          </a>
          <a
            href={pdfUrl}
            download="Rifaul_Hilal_Resume.pdf"
            class="px-4 py-2 min-h-[44px] bg-[var(--color-accent-600)] hover:bg-[var(--color-accent-700)] text-white text-xs font-mono font-bold transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
            </svg>
            <span>{$t('resume.download')}</span>
          </a>
          <button
            type="button"
            onclick={close}
            class="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center hover:bg-[var(--color-surface-raised)] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)] transition-colors cursor-pointer"
            aria-label={$t('modal.close')}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile/Compatibility Notice Bar -->
      <div class="px-4 sm:px-6 py-2 bg-[var(--color-surface-raised)] border-b border-[var(--color-border)] text-xs font-sans text-[var(--color-ink-secondary)] md:hidden">
        {$t('resume.fallbackNotice')}
      </div>

      <!-- PDF Viewer with Native Fallback -->
      <div class="flex-grow w-full h-full bg-[var(--color-surface)] relative">
        <object data="{pdfUrl}#toolbar=0&navpanes=0" type="application/pdf" class="w-full h-full block" title={$t('resume.title')}>
          <div class="p-8 flex flex-col items-center justify-center h-full text-center gap-4">
            <p class="text-sm text-[var(--color-ink-secondary)] max-w-md">{$t('resume.fallbackNotice')}</p>
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="px-6 py-3 min-h-[44px] bg-[var(--color-accent-600)] hover:bg-[var(--color-accent-700)] text-white text-xs font-mono font-bold uppercase tracking-wider"
            >
              {$t('resume.openTab')}
            </a>
          </div>
        </object>
      </div>
    </div>
  </div>
{/if}
