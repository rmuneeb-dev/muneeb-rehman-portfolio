import SplitType from 'split-type';
import { gsap } from 'gsap';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';

const useSplitAnimation = (ref, styles) => {
  useIsomorphicLayoutEffect(() => {
    if (!ref.current) return undefined;

    let splitted;
    const ctx = gsap.context(() => {
      splitted = new SplitType(ref.current, {
        types: 'chars',
        tagName: 'span',
        charClass: styles.char,
      });

      splitted.chars?.forEach((char, i) => {
        char.style.setProperty('--i', i);
      });
    }, ref);

    return () => {
      splitted?.revert();
      ctx.revert();
    };
  }, []);
};

export default useSplitAnimation;
