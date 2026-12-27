import { useRef } from 'react';

import Image from 'next/image';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/about/components/hero/styles/hero.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useWindowSize } from '@darkroom.engineering/hamo';

function Hero() {
  const rootRef = useRef();
  const windowSize = useWindowSize();
  const isMobile = useIsMobile();
  const heroImageRef = useRef();

  useIsomorphicLayoutEffect(() => {
    const mainScroller = typeof window !== 'undefined' ? document.querySelector('main') : null;
    if (!rootRef.current || !heroImageRef.current || !mainScroller) return undefined;

    const endValue = windowSize.height ? `bottom+=${windowSize.height * 0.35}` : 'bottom top';

    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroImageRef.current,
        { yPercent: isMobile ? -4 : -6 },
        {
          yPercent: isMobile ? 4 : 6,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: endValue,
            scrub: true,
            scroller: mainScroller,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    return () => ctx.revert();
  }, [windowSize.height, isMobile]);

  return (
    <section ref={rootRef} className={clsx(styles.root, 'layout-block-inner')}>
      <header className={styles.titleContainer}>
        <h2 className={clsx(styles.title, 'h2')}>Creating pixel-perfect interfaces from design to deployment.</h2>
      </header>
      <div className={styles.wrapper}>
        <div ref={heroImageRef} className={styles.imageContainer}>
          <Image priority quality={100} src="/assets/aistudio/image_9b53e5a2.png" sizes="100vw" fill alt="Muneeb Rehman" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
