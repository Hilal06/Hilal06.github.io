<script lang="ts">
  import { onMount } from 'svelte';

  let orb: HTMLElement | undefined = $state();
  let mouseX = 0;
  let mouseY = 0;
  let currentX = 0;
  let currentY = 0;

  onMount(() => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    mouseX = window.innerWidth / 2;
    mouseY = window.innerHeight / 2;
    currentX = mouseX;
    currentY = mouseY;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let reqId: number;
    const animate = () => {
      currentX += (mouseX - currentX) * 0.04;
      currentY += (mouseY - currentY) * 0.04;

      if (orb) {
        orb.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      reqId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(reqId);
    };
  });
</script>

<div class="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
  <div
    bind:this={orb}
    class="ambient-orb absolute top-0 left-0 w-[60vw] h-[60vw] max-w-[720px] max-h-[720px] opacity-60 will-change-transform"
  ></div>
</div>

<style>
  .ambient-orb {
    background: radial-gradient(circle, rgba(217, 78, 40, 0.1) 0%, rgba(217, 78, 40, 0.03) 45%, transparent 72%);
  }
</style>
