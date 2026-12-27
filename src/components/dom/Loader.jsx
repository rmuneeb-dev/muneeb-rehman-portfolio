import clsx from 'clsx';
import gsap from 'gsap';
import styles from '@src/components/dom/styles/loader.module.scss';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useMemo, useRef } from 'react';
import { useRouter } from 'next/router';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

const ROUTE_LABELS = {
  '/': 'HOME',
  '/about': 'ABOUT',
  '/projects': 'PROJECTS',
  '/work/flow-go': 'FLOW GO',
  '/work/tubbz': 'TUBBZ',
  '/work/connectx': 'CONNECTX',
  '/work/massey-report': 'MASSEY REPORT',
  '/projects/flow-go': 'FLOW GO',
  '/projects/tubbz': 'TUBBZ',
  '/projects/connectx': 'CONNECTX',
  '/projects/massey-report': 'MASSEY REPORT',
};

function Loader() {
  const [lenis, introOut, setIntroOut, setIsLoading, setIsAbout] = useStore(useShallow((state) => [state.lenis, state.introOut, state.setIntroOut, state.setIsLoading, state.setIsAbout]));

  const fullNameRef = useRef(null);
  const shortNameRef = useRef(null);
  const lineTopRef = useRef(null);
  const lineBottomRef = useRef(null);
  const sweepRef = useRef(null);
  const cornerRefs = useRef([]);
  const monogramRef = useRef(null);
  const root = useRef(null);
  const router = useRouter();

  const hasCompletedRef = useRef(false);

  const routeLabel = useMemo(() => {
    const cleanPath = (router.asPath || '/').split('?')[0].split('#')[0];
    if (ROUTE_LABELS[cleanPath]) return ROUTE_LABELS[cleanPath];
    const lastSegment = cleanPath.split('/').filter(Boolean).pop();
    return lastSegment ? lastSegment.replace(/-/g, ' ').toUpperCase() : 'HOME';
  }, [router.asPath]);

  useIsomorphicLayoutEffect(() => {
    if (!lenis || introOut || hasCompletedRef.current) return undefined;

    setIsAbout(router.asPath === '/about');

    const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      const layoutEl = document?.getElementById('layout');
      gsap.set(root.current, { x: '-100%', scale: 0.92 });
      gsap.set('main', { x: '0px', scale: 1, borderRadius: 0, height: 'auto', border: 'none', pointerEvents: 'auto' });
      if (layoutEl) gsap.set(layoutEl, { height: '100%' });
      gsap.set('header[role="banner"]', { autoAlpha: 1 });
      gsap.set([lineTopRef.current, lineBottomRef.current], { clearProps: 'transform' });
      hasCompletedRef.current = true;
      setIntroOut(true);
      setIsLoading(false);
      lenis.start();
      return undefined;
    }

    const ctx = gsap.context(() => {
      const layoutEl = document?.getElementById('layout');
      const corners = cornerRefs.current.filter(Boolean);

      gsap.set('header[role="banner"]', { autoAlpha: 0 });
      gsap.set(monogramRef.current, { autoAlpha: 0, y: 12 });
      gsap.set(fullNameRef.current, { yPercent: 105, autoAlpha: 0, letterSpacing: '0.08em' });
      gsap.set(shortNameRef.current, { yPercent: 105, autoAlpha: 0, letterSpacing: '0.05em' });
      gsap.set([lineTopRef.current, lineBottomRef.current], { scaleX: 0 });
      gsap.set(sweepRef.current, { scaleX: 0, transformOrigin: 'left center' });
      gsap.set(corners, { autoAlpha: 0, scale: 0.72 });

      lenis.scrollTo(0, { force: true });
      if (layoutEl) {
        gsap.set(layoutEl, { height: '90%' });
      }
      gsap.set('main', {
        x: '100%',
        scale: 0.92,
        opacity: 1,
        border: '2px solid #f0f4f1',
        borderRadius: '1.3888888889vw',
      });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(root.current, { x: '-100%', scale: 0.92 });
          gsap.set('main', {
            x: '0px',
            scale: 1,
            borderRadius: 0,
            height: 'auto',
            border: 'none',
            pointerEvents: 'auto',
          });
          if (layoutEl) {
            gsap.set(layoutEl, { height: '100%' });
          }
          gsap.set('header[role="banner"]', { autoAlpha: 1 });
          gsap.set([lineTopRef.current, lineBottomRef.current], { clearProps: 'transform' });
          hasCompletedRef.current = true;
          setIntroOut(true);
          setIsLoading(false);
          lenis.start();
        },
      });

      // 1. Cinematic entrance & Muneeb Rehman reveal (0s -> 1.08s, holds through 2.45s)
      tl.to(
        corners,
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.05,
          ease: 'power3.out',
        },
        0,
      )
        .to(
          monogramRef.current,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
          },
          0.12,
        )
        .to(
          [lineTopRef.current, lineBottomRef.current],
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.inOut',
          },
          0.05,
        )
        .to(
          fullNameRef.current,
          {
            yPercent: 0,
            autoAlpha: 1,
            letterSpacing: '-0.02em',
            duration: 0.9,
            ease: 'expo.out',
          },
          0.18,
        )
        .to(
          sweepRef.current,
          {
            scaleX: 0.56,
            duration: 1.9,
            ease: 'power1.inOut',
          },
          0.22,
        )
        // 2. Graceful transition to UI/UX × Frontend (2.42s -> 3.16s)
        .to(
          fullNameRef.current,
          {
            yPercent: -108,
            autoAlpha: 0,
            duration: 0.55,
            ease: 'power3.inOut',
          },
          2.42,
        )
        .to(
          shortNameRef.current,
          {
            yPercent: 0,
            autoAlpha: 1,
            letterSpacing: '-0.01em',
            duration: 0.64,
            ease: 'expo.out',
          },
          2.58,
        )
        .to(
          sweepRef.current,
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power2.inOut',
          },
          2.38,
        )
        // 3. Smooth cinematic exit into the portfolio (held longer, then 4.52s -> 5.52s)
        .to(
          shortNameRef.current,
          {
            yPercent: -24,
            autoAlpha: 0,
            duration: 0.42,
            ease: 'power2.in',
          },
          4.52,
        )
        .to(
          [lineTopRef.current, lineBottomRef.current],
          {
            scaleX: 0,
            duration: 0.46,
            ease: 'power3.inOut',
          },
          4.56,
        )
        .to(
          [monogramRef.current, ...corners],
          {
            autoAlpha: 0,
            scale: 1.06,
            duration: 0.38,
            ease: 'power2.in',
          },
          4.56,
        )
        .to(
          root.current,
          {
            scale: 0.92,
            borderRadius: '1.3888888889vw',
            duration: 0.4,
            ease: 'power3.inOut',
          },
          4.64,
        )
        .to(
          root.current,
          {
            x: '-100%',
            duration: 0.66,
            ease: 'expo.inOut',
          },
          4.84,
        )
        .to(
          'main',
          {
            x: '0px',
            duration: 0.66,
            ease: 'expo.inOut',
          },
          4.84,
        )
        .to(
          'main',
          {
            scale: 1,
            borderRadius: 0,
            duration: 0.48,
            ease: 'power3.out',
          },
          5.16,
        );

      if (layoutEl) {
        tl.to(
          layoutEl,
          {
            height: '100%',
            duration: 0.48,
            ease: 'power3.out',
          },
          5.16,
        );
      }

      tl.to(
        'header[role="banner"]',
        {
          autoAlpha: 1,
          duration: 0.45,
          ease: 'power2.out',
        },
        5.24,
      );
    });

    return () => {
      ctx.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lenis, introOut]);

  return (
    <div id="loader" ref={root} className={clsx(styles.root, introOut && styles.routeMode, 'layout-block-inner')}>
      <div className={styles.innerContainer}>
        {introOut && <div className={styles.routeBackdropGrid} aria-hidden="true" />}

        {!introOut && (
          <>
            <span
              ref={(el) => {
                cornerRefs.current[0] = el;
              }}
              className={clsx(styles.corner, styles.topLeft)}
              aria-hidden="true"
            />
            <span
              ref={(el) => {
                cornerRefs.current[1] = el;
              }}
              className={clsx(styles.corner, styles.topRight)}
              aria-hidden="true"
            />
            <span
              ref={(el) => {
                cornerRefs.current[2] = el;
              }}
              className={clsx(styles.corner, styles.bottomLeft)}
              aria-hidden="true"
            />
            <span
              ref={(el) => {
                cornerRefs.current[3] = el;
              }}
              className={clsx(styles.corner, styles.bottomRight)}
              aria-hidden="true"
            />
          </>
        )}

        <div className={styles.stage}>
          {!introOut ? (
            <div ref={monogramRef} className={clsx(styles.monogram, 'p-xs')}>
              <span className={styles.pulseDot} aria-hidden="true" />
              <span>MR · PORTFOLIO</span>
            </div>
          ) : (
            <div className={clsx(styles.routeHeader, 'p-xs')}>
              <span className={styles.routeDot} aria-hidden="true" />
              <span>MR · NAVIGATING</span>
            </div>
          )}

          <div ref={lineTopRef} className={clsx(styles.hairline, introOut && styles.routeHairline)} />

          <div className={styles.wordMask}>
            {introOut ? (
              <div key={routeLabel} className={styles.routeTitleWrap}>
                <h2 className={clsx(styles.routeTitle, 'h2')}>{routeLabel}</h2>
                <span className={clsx(styles.routeSub, 'p-xs')}>Muneeb Rehman · UI/UX × Frontend</span>
              </div>
            ) : (
              <>
                <h2 ref={fullNameRef} className={clsx(styles.fullName, 'h2')}>
                  Muneeb Rehman
                </h2>
                <h2 ref={shortNameRef} className={clsx(styles.shortName, 'h2')}>
                  UI/UX × Frontend
                </h2>
              </>
            )}
          </div>

          <div ref={lineBottomRef} className={clsx(styles.hairline, introOut && styles.routeHairline)}>
            {!introOut && <span ref={sweepRef} className={styles.sweepBar} />}
            {introOut && <span className={styles.routeSweepBar} />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Loader;
