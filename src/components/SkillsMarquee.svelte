<script lang="ts">
  import { reveal } from '../lib/actions';

  const skills = [
    { name: 'Kotlin', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg' },
    { name: 'Android Native', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg' },
    { name: 'Supabase', icon: 'https://cdn.simpleicons.org/supabase' },
    { name: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg' },
    { name: 'Svelte 5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/svelte/svelte-original.svg' },
    { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
    { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
    { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg' },
    { name: 'Tailwind CSS v4', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
    { name: 'Rust', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg' },
    { name: 'Spring Boot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg' },
    { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
    { name: 'C++ / Arduino', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
    { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
    { name: 'Redis', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
    { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
    { name: 'RabbitMQ', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rabbitmq/rabbitmq-original.svg' },
    { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
    { name: 'Ubuntu Server', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ubuntu/ubuntu-original.svg' },
    { name: 'MQTT', icon: 'https://cdn.simpleicons.org/mqtt' }
  ];

  const marqueeItems = [...skills, ...skills];
</script>

<section
  id="marquee"
  aria-label="Core technologies marquee"
  use:reveal={{ y: 24, duration: 0.7 }}
  class="marquee-container w-full py-5 border-y border-[var(--color-border)] bg-[var(--color-surface-overlay)] overflow-hidden relative z-10 select-none"
>
  <div class="marquee-mask-left absolute inset-y-0 left-0 w-20 sm:w-40 bg-gradient-to-r from-[var(--color-surface-overlay)] to-transparent z-10 pointer-events-none" aria-hidden="true"></div>
  <div class="marquee-mask-right absolute inset-y-0 right-0 w-20 sm:w-40 bg-gradient-to-l from-[var(--color-surface-overlay)] to-transparent z-10 pointer-events-none" aria-hidden="true"></div>

  <div class="flex whitespace-nowrap animate-marquee items-center">
    {#each marqueeItems as skill, idx}
      <div class="flex items-center justify-center gap-3 px-7 sm:px-9 group" aria-hidden={idx >= skills.length ? 'true' : undefined}>
        <img
          src={skill.icon}
          alt={idx < skills.length ? `${skill.name} icon` : ''}
          decoding="async"
          width="24"
          height="24"
          class="w-6 h-6 opacity-80 group-hover:opacity-100 transition-opacity duration-200"
        />
        <span class="text-xs sm:text-sm font-mono text-[var(--color-ink-secondary)] group-hover:text-[var(--color-accent-700)] transition-colors duration-200">
          {skill.name}
        </span>
      </div>
    {/each}
  </div>
</section>

<style>
  @keyframes marquee {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }

  .animate-marquee {
    animation: marquee 42s linear infinite;
    width: max-content;
  }

  .marquee-container:hover .animate-marquee {
    animation-play-state: paused;
  }
</style>
