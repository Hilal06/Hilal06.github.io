<script lang="ts">
  import { reveal } from '../lib/actions';
  import profileData from '../data/profile.json';
  import { t } from '../lib/i18n';

  const ACCESS_KEY = '32d536ac-693d-46d1-bc10-24ef9c832356';

  let status = $state<'idle' | 'loading' | 'success' | 'error'>('idle');
  let errorDetail = $state<string>('');
  let copied = $state(false);

  function copyEmail() {
    navigator.clipboard?.writeText(profileData.contact.email);
    copied = true;
    setTimeout(() => (copied = false), 2500);
  }

  async function handleSubmit(event: Event) {
    event.preventDefault();
    status = 'loading';
    errorDetail = '';

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const data = await response.json();

      if (response.ok && data.success) {
        status = 'success';
        form.reset();
      } else {
        status = 'error';
        errorDetail = data?.message || `HTTP ${response.status}`;
      }
    } catch (err) {
      status = 'error';
      errorDetail = err instanceof Error ? err.message : 'Network error';
    }
  }
</script>

<section
  id="contact"
  class="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 max-w-7xl mx-auto relative z-10 w-full scroll-mt-24"
>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
    <!-- Left Column -->
    <div class="flex flex-col gap-6" use:reveal={{ y: 24, duration: 0.8 }}>
      <h2 class="display-title-v2 font-bold text-[var(--color-ink-primary)]">
        {$t('contact.title')}
      </h2>

      <div class="p-5 bg-[var(--color-surface-overlay)] border border-[var(--color-border)]">
        <p class="text-sm sm:text-base text-[var(--color-ink-secondary)] font-sans leading-relaxed max-w-xl">
          {$t('contact.desc')}
        </p>
      </div>

      <!-- Direct Contact Card -->
      <div class="p-4 border border-[var(--color-border)] bg-[var(--color-surface-overlay)] flex items-center justify-between gap-4 max-w-md">
        <div class="flex items-center gap-3 overflow-hidden min-w-0">
          <span class="w-2 h-2 bg-[var(--color-status-ok)] inline-block shrink-0" aria-hidden="true"></span>
          <div class="flex flex-col truncate min-w-0">
            <span class="text-xs font-mono text-[var(--color-ink-muted)] uppercase tracking-wider">
              {$t('contact.directLabel')}
            </span>
            <a
              href={`mailto:${profileData.contact.email}`}
              class="font-mono text-sm text-[var(--color-ink-primary)] hover:text-[var(--color-accent-700)] truncate font-bold transition-colors"
            >
              {profileData.contact.email}
            </a>
          </div>
        </div>

        <button
          type="button"
          onclick={copyEmail}
          class="px-4 py-2.5 min-h-[44px] text-xs font-mono font-bold bg-[var(--color-ink-primary)] hover:bg-[var(--color-accent-700)] text-white transition-colors shrink-0 cursor-pointer"
        >
          {copied ? $t('contact.copied') : $t('contact.copyEmail')}
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-3 font-mono text-xs">
        <a
          href={profileData.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          class="px-4 py-2.5 min-h-[44px] flex items-center border border-[var(--color-border)] bg-[var(--color-surface-overlay)] hover:bg-[var(--color-surface)] text-[var(--color-ink-primary)] font-semibold transition-colors"
        >
          LinkedIn &rarr;
        </a>
        <a
          href={profileData.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          class="px-4 py-2.5 min-h-[44px] flex items-center border border-[var(--color-border)] bg-[var(--color-surface-overlay)] hover:bg-[var(--color-surface)] text-[var(--color-ink-primary)] font-semibold transition-colors"
        >
          GitHub &rarr;
        </a>
      </div>
    </div>

    <!-- Right Column: Warm Stone Form Panel -->
    <div class="relative" use:reveal={{ y: 24, duration: 0.8, delay: 0.1 }}>
      <div class="border border-[var(--color-border)] bg-[var(--color-surface-overlay)] font-mono text-left">
        <div class="px-6 py-3 bg-[var(--color-surface)] border-b border-[var(--color-border)] flex items-center justify-between text-xs">
          <div class="flex items-center gap-2.5">
            <span class="w-2 h-2 bg-[var(--color-accent-600)] inline-block" aria-hidden="true"></span>
            <span class="font-bold tracking-wider text-[var(--color-ink-primary)]">contact-message</span>
          </div>
          <span class="text-xs font-bold text-[var(--color-status-ok)]">READY</span>
        </div>

        <form onsubmit={handleSubmit} class="p-6 sm:p-8 flex flex-col gap-5">
          <input type="hidden" name="access_key" value={ACCESS_KEY} />
          <input type="hidden" name="subject" value="New Submission from Portfolio" />

          <div class="flex flex-col gap-2">
            <label for="contact-name" class="text-xs font-bold text-[var(--color-ink-primary)] flex items-center gap-2">
              <span class="text-[var(--color-accent-700)]" aria-hidden="true">&gt;</span>
              <span>{$t('contact.nameLabel')}</span>
            </label>
            <input
              type="text"
              id="contact-name"
              name="name"
              required
              autocomplete="name"
              placeholder={$t('contact.namePlaceholder')}
              class="w-full px-4 py-3 text-base sm:text-sm font-sans border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-primary)] focus:border-[var(--color-accent-600)] focus:bg-[var(--color-surface-overlay)] focus:outline-none transition-colors"
            />
          </div>

          <div class="flex flex-col gap-2">
            <label for="contact-email" class="text-xs font-bold text-[var(--color-ink-primary)] flex items-center gap-2">
              <span class="text-[var(--color-accent-700)]" aria-hidden="true">&gt;</span>
              <span>{$t('contact.emailLabel')}</span>
            </label>
            <input
              type="email"
              id="contact-email"
              name="email"
              required
              autocomplete="email"
              placeholder={$t('contact.emailPlaceholder')}
              class="w-full px-4 py-3 text-base sm:text-sm font-sans border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-primary)] focus:border-[var(--color-accent-600)] focus:bg-[var(--color-surface-overlay)] focus:outline-none transition-colors"
            />
          </div>

          <div class="flex flex-col gap-2">
            <label for="contact-message" class="text-xs font-bold text-[var(--color-ink-primary)] flex items-center gap-2">
              <span class="text-[var(--color-accent-700)]" aria-hidden="true">&gt;</span>
              <span>{$t('contact.messageLabel')}</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows="4"
              placeholder={$t('contact.messagePlaceholder')}
              class="w-full px-4 py-3 text-base sm:text-sm font-sans border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-primary)] focus:border-[var(--color-accent-600)] focus:bg-[var(--color-surface-overlay)] focus:outline-none transition-colors resize-y min-h-[120px]"
            ></textarea>
          </div>

          {#if status === 'success'}
            <div
              role="status"
              class="p-4 border border-[var(--color-status-ok-border)] bg-[var(--color-status-ok-bg)] text-[var(--color-status-ok)] text-xs sm:text-sm font-sans font-medium"
            >
              {$t('contact.successMsg')}
            </div>
          {:else if status === 'error'}
            <div
              role="alert"
              class="p-4 border border-[var(--color-status-err-border)] bg-[var(--color-status-err-bg)] text-[var(--color-status-err)] text-xs sm:text-sm font-sans flex flex-col gap-1.5"
            >
              <strong class="font-bold">{$t('contact.errorTitle')}</strong>
              <p>
                {$t('contact.errorBody')}
                <a href={`mailto:${profileData.contact.email}`} class="underline font-semibold">
                  {profileData.contact.email}
                </a>
                {#if errorDetail}
                  <span class="block text-xs font-mono mt-1">({errorDetail})</span>
                {/if}
              </p>
            </div>
          {/if}

          <button
            type="submit"
            disabled={status === 'loading'}
            class="w-full mt-1 min-h-[48px] bg-[var(--color-accent-600)] hover:bg-[var(--color-accent-700)] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
          >
            {#if status === 'loading'}
              <span>{$t('contact.sending')}</span>
            {:else if status === 'error'}
              <span>{$t('contact.retryBtn')}</span>
            {:else}
              <span>{$t('contact.sendBtn')}</span>
            {/if}
          </button>
        </form>
      </div>
    </div>
  </div>
</section>

<style>
  .display-title-v2 {
    font-size: clamp(2rem, 4.5vw, 3.375rem);
    line-height: 1.05;
    font-family: var(--font-mono);
    letter-spacing: -0.03em;
  }
</style>
