import { useEffect, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

const useIntersected = (ref, threshold = 0) => {
  const [intersected, setIntersected] = useState(false);
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return undefined;

    const mainEl = document.querySelector('main');

    const checkVisibility = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top < viewportHeight && rect.bottom > 0) {
        setIntersected(true);
      } else if (rect.top >= viewportHeight) {
        setIntersected(false);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
          if (entry.isIntersecting) {
            setIntersected(true);
          } else if (entry.boundingClientRect.top >= viewportHeight) {
            setIntersected(false);
          }
        });
      },
      {
        root: mainEl || null,
        threshold,
      },
    );

    observer.observe(el);
    checkVisibility();

    const rafId = window.requestAnimationFrame(checkVisibility);
    const onScroll = () => checkVisibility();
    mainEl?.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      mainEl?.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, threshold, isLoading]);

  return intersected;
};

export default useIntersected;
