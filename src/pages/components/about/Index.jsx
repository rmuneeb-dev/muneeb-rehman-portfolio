import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Image from 'next/image';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/components/about/styles/about.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useRef } from 'react';

const FOCUS_AREAS = ['UI/UX Design', 'Frontend Development', 'Creative Development'];

function About() {
  const isMobile = useIsMobile();
  const rootRef = useRef(null);
  const portraitFrameRef = useRef(null);
  const portraitImageRef = useRef(null);
  const contentRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const scroller = document?.querySelector('main');
    const ctx = gsap.context(() => {
      if (portraitFrameRef.current) {
        gsap.fromTo(
          portraitFrameRef.current,
          { y: 28, opacity: 0.92 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: rootRef.current,
              start: 'top 82%',
              toggleActions: 'play none none none',
              scroller,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      if (!isMobile && portraitImageRef.current) {
        gsap.fromTo(
          portraitImageRef.current,
          { yPercent: -2, scale: 1.02 },
          {
            yPercent: 2,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: rootRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              scroller,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      if (contentRef.current) {
        const blocks = contentRef.current.querySelectorAll('[data-about-block]');
        if (blocks.length) {
          gsap.fromTo(
            blocks,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: contentRef.current,
                start: 'top 84%',
                toggleActions: 'play none none none',
                scroller,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      }
    });

    return () => ctx.kill();
  }, [isMobile]);

  return (
    <section ref={rootRef} className={styles.root}>
      <div className={clsx(styles.grid, 'layout-grid-inner')}>
        {/* LEFT COLUMN — PERSONAL IMAGE */}
        <div className={styles.visualCol}>
          <div ref={portraitFrameRef} className={styles.portraitWrap}>
            <div className={styles.frameOffset} aria-hidden="true" />
            <div className={styles.imageContainer}>
              <div ref={portraitImageRef} className={styles.imageParallax}>
                <Image priority src="/assets/aistudio/image.png_1497a086_2K_9b8c8d29.jpg" sizes="(max-width: 812px) 92vw, 42vw" fill alt="Muneeb Rehman" className={styles.portraitImg} />
              </div>
              <span className={clsx(styles.cornerMark, styles.cornerTL)} aria-hidden="true" />
              <span className={clsx(styles.cornerMark, styles.cornerBR)} aria-hidden="true" />
            </div>
            <div className={clsx(styles.imageCaption, 'p-xs')}>
              <span>LAHORE, PAKISTAN</span>
              <span>UI/UX × FRONTEND</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — PERSONAL INFORMATION */}
        <div ref={contentRef} className={styles.contentCol}>
          <div data-about-block className={styles.labelRow}>
            <span className={styles.labelDot} aria-hidden="true" />
            <span className={clsx('p-x', styles.sectionLabel)}>ABOUT ME</span>
          </div>

          <div data-about-block className={styles.headingBlock}>
            <AppearTitle>
              <h2 className={clsx('h2', 'bold', styles.heading)}>BEHIND THE DIGITAL EXPERIENCES.</h2>
            </AppearTitle>
          </div>

          <div data-about-block className={styles.dividerBlock}>
            <p className={clsx('p-l', 'medium', styles.identity)}>UI/UX Designer × Frontend Developer</p>
            <p className={clsx('p-l', styles.tagline)}>
              <span className={styles.taglineRule} aria-hidden="true" />
              <span>Call me </span>
              <strong className={styles.taglineAccent}>MR.</strong>
            </p>
            <p className={clsx('h6', styles.statement)}>&ldquo;I design thoughtful digital experiences and build the interactions behind them.&rdquo;</p>
          </div>

          <div data-about-block className={styles.dividerBlock}>
            <span className={clsx('p-xs', styles.blockHeading)}>WHAT I DO</span>
            <ul className={styles.focusList}>
              {FOCUS_AREAS.map((area) => (
                <li key={area} className={clsx('p-l', styles.focusItem)}>
                  <span className={styles.focusBullet} aria-hidden="true" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-about-block className={clsx(styles.dividerBlock, styles.metaGrid)}>
            <div className={styles.metaItem}>
              <span className={clsx('p-xs', styles.blockHeading)}>MY APPROACH</span>
              <p className={clsx('p-l', styles.metaValue)}>Design meets functionality.</p>
            </div>
            <div className={styles.metaItem}>
              <span className={clsx('p-xs', styles.blockHeading)}>LOCATION</span>
              <p className={clsx('p-l', styles.metaValue)}>Lahore, Pakistan</p>
            </div>
          </div>

          <div data-about-block className={styles.ctaRow}>
            <ButtonLink href="/about" label="ABOUT ME" />
            <ButtonLink href="/assets/aistudio/Muneeb_Rehman_CV_8b178a3b.pdf" download="Muneeb_Rehman_CV.pdf" label="DOWNLOAD CV" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
