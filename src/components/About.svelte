<script lang="ts">
  import { reveal } from '../lib/actions';
  import { t } from '../lib/i18n';

  interface SkillItem {
    name: string;
    isPrimary?: boolean;
  }

  interface SkillCategory {
    titleKey: string;
    skills: SkillItem[];
  }

  const skillCategories: SkillCategory[] = [
    {
      titleKey: 'cat.backend',
      skills: [
        { name: 'Laravel', isPrimary: true },
        { name: 'Spring Boot', isPrimary: true },
        { name: 'Rust (Axum)' },
        { name: 'NodeJS' },
        { name: 'Python' },
        { name: 'PHP', isPrimary: true },
        { name: 'Supabase Cloud' },
        { name: 'PostgreSQL', isPrimary: true },
        { name: 'Redis' },
        { name: 'MySQL' },
        { name: 'RabbitMQ AMQP' },
        { name: 'REST APIs', isPrimary: true }
      ]
    },
    {
      titleKey: 'cat.mobile',
      skills: [
        { name: 'Kotlin', isPrimary: true },
        { name: 'Jetpack Compose (M3)', isPrimary: true },
        { name: 'Room SQLite DB', isPrimary: true },
        { name: 'Android SDK', isPrimary: true },
        { name: 'Coroutines & Flow' },
        { name: 'CAS Storage Engine' }
      ]
    },
    {
      titleKey: 'cat.iot',
      skills: [
        { name: 'ESP32 / ESP8266', isPrimary: true },
        { name: 'Arduino C++', isPrimary: true },
        { name: 'Node-RED' },
        { name: 'MQTT Protocol', isPrimary: true },
        { name: 'Grafana' },
        { name: 'WebSockets' }
      ]
    },
    {
      titleKey: 'cat.devops',
      skills: [
        { name: 'Docker', isPrimary: true },
        { name: 'Ubuntu / Fedora Server', isPrimary: true },
        { name: 'Bash / Shell Scripting', isPrimary: true },
        { name: 'TUI Automation' },
        { name: 'Homelab Microservices' },
        { name: 'Git', isPrimary: true }
      ]
    },
    {
      titleKey: 'cat.frontend',
      skills: [
        { name: 'Svelte 5', isPrimary: true },
        { name: 'React (Inertia.js)' },
        { name: 'TypeScript', isPrimary: true },
        { name: 'JavaScript' },
        { name: 'Tailwind CSS v4', isPrimary: true },
        { name: 'Vite' },
        { name: 'GSAP' }
      ]
    }
  ];

  let highlights = $derived([
    {
      title: $t('about.highlights.eduTitle'),
      subtitle: $t('about.highlights.eduSub'),
      badge: $t('about.highlights.eduBadge')
    },
    {
      title: $t('about.highlights.expTitle'),
      subtitle: $t('about.highlights.expSub'),
      badge: $t('about.highlights.expBadge')
    },
    {
      title: $t('about.highlights.homeTitle'),
      subtitle: $t('about.highlights.homeSub'),
      badge: $t('about.highlights.homeBadge')
    }
  ]);
</script>

<section
  id="about"
  class="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 max-w-7xl mx-auto relative z-10 flex flex-col gap-16 scroll-mt-24"
>
  <!-- Header -->
  <div
    class="flex flex-col gap-3 border-b border-[var(--color-border)] pb-6"
    use:reveal={{ y: 24, duration: 0.8 }}
  >
    <h2 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--color-ink-primary)] tracking-[-0.03em]">
      {$t('about.title')}
    </h2>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start font-mono">
    <!-- Left: Engineering Philosophy -->
    <div class="lg:col-span-7 flex flex-col gap-6">
      <div class="p-8 sm:p-10 border border-[var(--color-border)] bg-[var(--color-surface-overlay)] flex flex-col gap-5">
        <h3 class="text-2xl sm:text-3xl font-extrabold text-[var(--color-ink-primary)] tracking-[-0.02em] leading-tight">
          {$t('about.philosophyTitle')}
        </h3>
        <p class="text-sm sm:text-base text-[var(--color-ink-secondary)] leading-relaxed font-sans font-normal border-t border-[var(--color-border)] pt-4">
          {$t('about.philosophyBody')}
        </p>
      </div>
    </div>

    <!-- Right: Verified Experience & Education Rows -->
    <div class="lg:col-span-5 flex flex-col divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] bg-[var(--color-surface-overlay)] px-6">
      {#each highlights as item}
        <div class="py-5 flex flex-col gap-2">
          <div class="flex items-center justify-between text-xs">
            <span class="text-[var(--color-accent-700)] font-bold tracking-widest uppercase">
              {item.badge}
            </span>
          </div>
          <h4 class="text-base font-bold text-[var(--color-ink-primary)] leading-snug">
            {item.title}
          </h4>
          <p class="text-xs sm:text-sm text-[var(--color-ink-secondary)] font-sans leading-relaxed">
            {item.subtitle}
          </p>
        </div>
      {/each}
    </div>
  </div>

  <!-- Categorized Skills Ecosystem -->
  <div
    id="skills"
    class="flex flex-col gap-8 pt-6 scroll-mt-28 font-mono"
    use:reveal={{ y: 24, duration: 0.8, delay: 0.15 }}
  >
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--color-border)] pb-4">
      <h3 class="text-2xl sm:text-3xl font-extrabold text-[var(--color-ink-primary)] tracking-[-0.02em]">
        {$t('about.ecosystemTitle')}
      </h3>
      <div class="flex items-center gap-5 text-xs text-[var(--color-ink-secondary)]">
        <span class="flex items-center gap-2">
          <span class="w-2 h-2 bg-[var(--color-accent-600)] inline-block" aria-hidden="true"></span>
          {$t('about.primaryLegend')}
        </span>
        <span class="flex items-center gap-2">
          <span class="w-2 h-2 bg-[var(--color-border)] border border-[var(--color-ink-muted)] inline-block" aria-hidden="true"></span>
          {$t('about.toolsLegend')}
        </span>
      </div>
    </div>

    <div class="flex flex-col divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] bg-[var(--color-surface-overlay)] px-6">
      {#each skillCategories as cat}
        <div class="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          <div class="md:col-span-4 flex items-center gap-2.5">
            <span class="text-[var(--color-accent-700)] text-xs font-bold shrink-0" aria-hidden="true">&gt;</span>
            <span class="text-sm font-bold text-[var(--color-ink-primary)] tracking-wide">{$t(cat.titleKey)}</span>
          </div>
          <div class="md:col-span-8 flex flex-wrap gap-2">
            {#each cat.skills as skill}
              <span
                class="px-2.5 py-1 text-xs border flex items-center gap-1.5 {skill.isPrimary ? 'bg-[var(--color-accent-50)] border-[var(--color-accent-200)] text-[var(--color-accent-700)] font-semibold' : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-ink-primary)]'}"
              >
                {#if skill.isPrimary}
                  <span class="w-1.5 h-1.5 bg-[var(--color-accent-700)] inline-block shrink-0" aria-hidden="true"></span>
                {/if}
                {skill.name}
              </span>
            {/each}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
