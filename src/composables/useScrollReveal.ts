import { onMounted, onBeforeUnmount, type Ref } from 'vue';

export function useScrollReveal(root: Ref<HTMLElement | null>) {
  let observer: IntersectionObserver | undefined;
  onMounted(() => {
    if (
      !root.value ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove('reveal-pending');
          entry.target.classList.add('reveal-visible');
          observer?.unobserve(entry.target);
        }
      },
      { threshold: 0.08 },
    );
    root.value.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight) return;
      element.classList.add('reveal-pending');
      observer?.observe(element);
    });
  });
  onBeforeUnmount(() => observer?.disconnect());
}
