import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function reveal(node: HTMLElement, { delay = 0, y = 16, duration = 0.55, ease = 'power3.out' } = {}) {
  const mm = gsap.matchMedia();

  mm.add(
    {
      reduceMotion: '(prefers-reduced-motion: reduce)',
      allowMotion: '(prefers-reduced-motion: no-preference)'
    },
    (context) => {
      if (context.conditions?.reduceMotion) {
        gsap.set(node, { y: 0 });
        return;
      }

      gsap.from(node, {
        y,
        duration,
        delay,
        ease,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: node,
          start: 'top 92%',
          once: true
        }
      });
    }
  );

  return {
    destroy() {
      mm.revert();
    }
  };
}

export function magnetic(node: HTMLElement, strength = 0.25) {
  if (typeof window === 'undefined') return { destroy() {} };
  if (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return { destroy() {} };
  }

  const handleMouseMove = (e: MouseEvent) => {
    const { left, top, width, height } = node.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * strength;
    const y = (e.clientY - (top + height / 2)) * strength;
    gsap.to(node, { x, y, duration: 0.25, ease: 'power2.out' });
  };

  const handleMouseLeave = () => {
    gsap.to(node, { x: 0, y: 0, duration: 0.4, ease: 'power2.out' });
  };

  node.addEventListener('mousemove', handleMouseMove);
  node.addEventListener('mouseleave', handleMouseLeave);

  return {
    destroy() {
      node.removeEventListener('mousemove', handleMouseMove);
      node.removeEventListener('mouseleave', handleMouseLeave);
      gsap.killTweensOf(node);
    }
  };
}
