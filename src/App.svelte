<script lang="ts">
  import { onMount } from 'svelte';
  import Hero from './components/Hero.svelte';
  import Projects from './components/Projects.svelte';
  import Footer from './components/Footer.svelte';
  import About from './components/About.svelte';
  import Contact from './components/Contact.svelte';
  import GlowOrb from './components/GlowOrb.svelte';
  import SkillsMarquee from './components/SkillsMarquee.svelte';
  import Navbar from './components/Navbar.svelte';
  import { getProfile, getRepos } from './lib/github';
  import type { GitHubProfile, Project } from './lib/types';
  import projectsData from './data/projects.json';
  import Lenis from 'lenis';
  import gsap from 'gsap';
  import ScrollTrigger from 'gsap/ScrollTrigger';
  import { t } from './lib/i18n';

  gsap.registerPlugin(ScrollTrigger);

  const buildLocalProjects = (): Project[] =>
    (projectsData as Project[]).map((localRepo) => ({
      ...localRepo,
      name: localRepo.name || localRepo.html_url.split('/').pop() || 'Project',
      language: localRepo.language || '',
      updated_at: localRepo.updated_at || ''
    }));

  let profile = $state<GitHubProfile | null>(null);
  let repos = $state<Project[]>(buildLocalProjects());
  let loadingRepos = $state(false);

  onMount(() => {
    if (typeof window !== 'undefined') {
      window.history.scrollRestoration = 'manual';
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let tickerHandler: ((time: number) => void) | null = null;
    const scrollHandler = () => ScrollTrigger.update();

    if (!reduceMotion) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (val) => Math.min(1, 1.001 - Math.pow(2, -10 * val))
      });
      lenis.on('scroll', scrollHandler);
      tickerHandler = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tickerHandler);
      gsap.ticker.lagSmoothing(0, 0);
    }

    (async () => {
      try {
        const [ghProfile, githubRepos] = await Promise.all([
          getProfile('Hilal06'),
          getRepos('Hilal06')
        ]);
        profile = ghProfile;

        if (githubRepos.length > 0) {
          repos = (projectsData as Project[]).map((localRepo) => {
            const ghRepo = localRepo.html_url
              ? githubRepos.find((r) => r.html_url === localRepo.html_url)
              : undefined;
            if (ghRepo) {
              return {
                ...localRepo,
                name: ghRepo.name,
                language: ghRepo.language,
                updated_at: ghRepo.updated_at
              };
            }
            return {
              ...localRepo,
              name: localRepo.name || localRepo.html_url.split('/').pop() || 'Project',
              language: localRepo.language || '',
              updated_at: ''
            };
          });
        }
      } catch (err) {
        console.error('Could not hydrate GitHub data:', err);
      }
    })();

    return () => {
      if (tickerHandler) gsap.ticker.remove(tickerHandler);
      if (lenis) {
        lenis.off('scroll', scrollHandler);
        lenis.destroy();
      }
    };
  });
</script>

<a
  href="#main-content"
  class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[250] focus:px-4 focus:py-2.5 focus:bg-[var(--color-accent-700)] focus:text-white focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider"
>
  {$t('nav.skip')}
</a>

<div class="min-h-screen flex flex-col bg-[var(--color-canvas)] bg-developer-grid text-[var(--color-ink-primary)] selection:bg-[var(--color-accent-600)]/20 selection:text-[var(--color-accent-800)]">
  <Navbar />
  <GlowOrb />

  <main id="main-content" class="flex-grow relative overflow-x-clip">
    <Hero {profile} />
    <SkillsMarquee />
    <Projects {repos} loading={loadingRepos} />
    <About />
    <Contact />
  </main>

  <Footer />
</div>
