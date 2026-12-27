/* eslint-disable react/jsx-props-no-spreading */
import { useEffect, useMemo, useRef } from 'react';

import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import CustomHead from '@src/components/dom/CustomHead';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/components/caseStudy/styles/caseStudy.module.scss';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';

function CaseStudyView({ project, prevProject, nextProject }) {
  const rootRef = useRef(null);
  const [isLoading, setFluidColor] = useStore(useShallow((state) => [state.isLoading, state.setFluidColor]));

  useEffect(() => {
    if (project?.fluidColor) {
      setFluidColor(project.fluidColor);
    }
    return () => {
      setFluidColor('#d7d7d4');
    };
  }, [project, setFluidColor]);

  useIsomorphicLayoutEffect(() => {
    if (!rootRef.current || isLoading) return undefined;

    const scroller = document?.querySelector('main');
    const ctx = gsap.context(() => {
      const blocks = rootRef.current.querySelectorAll('[data-cs-reveal]');
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 88%',
              toggleActions: 'play none none none',
              scroller,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    }, rootRef.current);

    return () => ctx.kill();
  }, [isLoading, project.id]);

  const seo = useMemo(
    () => ({
      title: `Muneeb Rehman — ${project.title} Case Study`,
      description: project.overview,
      keywords: [project.title, `${project.title} Case Study`, project.category, 'Muneeb Rehman', 'UI/UX Design', 'Frontend Development'],
    }),
    [project],
  );

  return (
    <>
      <CustomHead {...seo} />
      <article ref={rootRef} className={clsx(styles.root, styles[project.caseTheme])}>
        {/* Top Navigation Bar */}
        <div className="layout-block-inner">
          <div className={styles.topBar}>
            <Link href="/projects" scroll={false} className={clsx(styles.backLink, 'p-xs')}>
              <span aria-hidden="true">←</span>
              <span>Back to Projects</span>
            </Link>
            <span className={clsx(styles.heroIndex, 'p-xs')}>CASE STUDY {project.number} / 04</span>
          </div>
        </div>

        {/* Hero */}
        <header className={clsx(styles.hero, 'layout-grid-inner')}>
          <div data-cs-reveal className={styles.heroLeft}>
            <span className={clsx(styles.eyebrow, 'p-xs')}>
              <span className={styles.eyebrowBar} aria-hidden="true" />
              <span>{project.category}</span>
            </span>
            <h1 className={clsx(styles.heroTitle, 'h1')}>{project.title}</h1>
            <p className={clsx(styles.heroTagline, 'h4')}>{project.tagline}</p>
          </div>

          <aside data-cs-reveal className={styles.heroRight}>
            <div className={styles.metaPair}>
              <span className={clsx(styles.metaLabel, 'p-xs')}>My Role</span>
              <span className={clsx(styles.metaValue, 'p-l')}>{project.contribution}</span>
            </div>
            <div className={styles.metaPair}>
              <span className={clsx(styles.metaLabel, 'p-xs')}>Category</span>
              <span className={clsx(styles.metaValue, 'p-l')}>{project.category}</span>
            </div>
            <div className={styles.metaPair}>
              <span className={clsx(styles.metaLabel, 'p-xs')}>Visual Direction</span>
              <span className={clsx(styles.metaValue, 'p-l')}>{project.themeName}</span>
            </div>
          </aside>

          {project.disclaimer ? (
            <div data-cs-reveal className={clsx(styles.disclaimerBanner, 'p-xs')}>
              <strong>Note:</strong>
              <span>{project.disclaimer}</span>
            </div>
          ) : null}
        </header>

        {/* Primary Project Visual */}
        <div data-cs-reveal className={clsx(styles.heroMediaWrap, 'layout-block-inner')}>
          <div className={styles.heroMedia}>
            <Image src={project.img} fill priority sizes="100vw" alt={`${project.title} — ${project.category}`} />
          </div>
        </div>

        {/* 01 — Project Overview */}
        <section data-cs-reveal className={clsx(styles.band, 'layout-grid-inner')}>
          <div className={styles.colLabel}>
            <span className={clsx(styles.sectionIndex, 'p-xs')}>01</span>
            <h2 className={clsx(styles.sectionHeading, 'h4')}>Project Overview</h2>
          </div>
          <div className={styles.colBody}>
            <p className={clsx(styles.proseLarge, 'h6')}>{project.overview}</p>
          </div>
        </section>

        {/* 02 — Challenge & Objectives */}
        <section data-cs-reveal className={clsx(styles.band, 'layout-grid-inner')}>
          <div className={styles.colLabel}>
            <span className={clsx(styles.sectionIndex, 'p-xs')}>02</span>
            <h2 className={clsx(styles.sectionHeading, 'h4')}>Challenge & Objectives</h2>
          </div>
          <div className={styles.colBody}>
            <div className={styles.splitGrid}>
              <div className={styles.infoCard}>
                <span className={clsx(styles.metaLabel, 'p-xs')}>The Challenge</span>
                <h3 className={clsx(styles.cardTitle, 'h5')}>Problem Framing</h3>
                <p className={clsx(styles.proseMuted, 'p-l')}>{project.challenge}</p>
              </div>
              <div className={styles.infoCard}>
                <span className={clsx(styles.metaLabel, 'p-xs')}>Project Objectives</span>
                <h3 className={clsx(styles.cardTitle, 'h5')}>Goals & Intent</h3>
                <ul className={styles.checkList}>
                  {project.objectives.map((goal) => (
                    <li key={goal} className={clsx(styles.checkItem, 'p-l')}>
                      <span className={styles.checkDot} aria-hidden="true" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 03 — My Role & Design Approach */}
        <section data-cs-reveal className={clsx(styles.band, 'layout-grid-inner')}>
          <div className={styles.colLabel}>
            <span className={clsx(styles.sectionIndex, 'p-xs')}>03</span>
            <h2 className={clsx(styles.sectionHeading, 'h4')}>Role & Visual Direction</h2>
          </div>
          <div className={styles.colBody}>
            <div className={styles.splitGrid}>
              <div className={styles.infoCard}>
                <span className={clsx(styles.metaLabel, 'p-xs')}>Role & Responsibilities</span>
                <h3 className={clsx(styles.cardTitle, 'h5')}>{project.contribution}</h3>
                <ul className={styles.checkList}>
                  {project.roleDetails.map((item) => (
                    <li key={item} className={clsx(styles.checkItem, 'p-l')}>
                      <span className={styles.checkDot} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.infoCard}>
                <span className={clsx(styles.metaLabel, 'p-xs')}>Design Approach</span>
                <h3 className={clsx(styles.cardTitle, 'h5')}>Visual System</h3>
                <p className={clsx(styles.proseMuted, 'p-l')}>{project.designApproach}</p>
              </div>
            </div>

            <div className={styles.paletteRow}>
              {project.palette.map((swatch) => (
                <div key={swatch.hex} className={styles.swatchCard}>
                  <div className={styles.swatchColor} style={{ backgroundColor: swatch.hex }} />
                  <div className={styles.swatchMeta}>
                    <span className={clsx(styles.swatchName, 'p-xs')}>{swatch.name}</span>
                    <span className={clsx(styles.swatchHex, 'p-xs')}>{swatch.hex}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 — Key Features / Key Design Focus */}
        <section data-cs-reveal className={clsx(styles.band, 'layout-grid-inner')}>
          <div className={styles.colLabel}>
            <span className={clsx(styles.sectionIndex, 'p-xs')}>04</span>
            <h2 className={clsx(styles.sectionHeading, 'h4')}>{project.focusHeading}</h2>
          </div>
          <div className={styles.colBody}>
            <div className={styles.featuresGrid}>
              {project.keyItems.map((item, idx) => (
                <div key={item.title} className={styles.featureCard}>
                  <span className={clsx(styles.featureNum, 'p-xs')}>0{idx + 1}</span>
                  <h3 className={clsx(styles.featureTitle, 'p-l')}>{item.title}</h3>
                  <p className={clsx(styles.featureText, 'p-xs')}>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 — Final Solution & Reflection */}
        <section data-cs-reveal className={clsx(styles.band, 'layout-grid-inner')}>
          <div className={styles.colLabel}>
            <span className={clsx(styles.sectionIndex, 'p-xs')}>05</span>
            <h2 className={clsx(styles.sectionHeading, 'h4')}>Solution & Reflection</h2>
          </div>
          <div className={styles.colBody}>
            <div className={styles.outcomeBand}>
              <div className={styles.solutionCard}>
                <span className={clsx(styles.metaLabel, 'p-xs')}>Final Solution</span>
                <h3 className={clsx(styles.cardTitle, 'h5')}>Unified Experience</h3>
                <p className={clsx(styles.proseMuted, 'p-l')}>{project.solution}</p>
              </div>
              <div className={styles.reflectionCard}>
                <span className={clsx(styles.metaLabel, 'p-xs')}>Project Reflection</span>
                <h3 className={clsx(styles.cardTitle, 'h5')}>Design Takeaway</h3>
                <p className={clsx(styles.proseMuted, 'p-l')}>{project.reflection}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Previous / Next Navigation */}
        <nav className={clsx(styles.navSection, 'layout-block-inner')} aria-label="Case study navigation">
          <div className={styles.navGrid}>
            <Link href={prevProject.link} scroll={false} className={styles.navCard}>
              <span className={clsx(styles.navDir, 'p-xs')}>← Previous Project</span>
              <span className={clsx(styles.navTitle, 'h4')}>{prevProject.title}</span>
              <span className={clsx(styles.navCat, 'p-xs')}>{prevProject.category}</span>
              <div className={styles.navThumb}>
                <Image src={prevProject.img} fill sizes="(max-width: 812px) 92vw, 44vw" alt={prevProject.title} />
              </div>
            </Link>

            <Link href={nextProject.link} scroll={false} className={clsx(styles.navCard, styles.navCardNext)}>
              <span className={clsx(styles.navDir, 'p-xs')}>Next Project →</span>
              <span className={clsx(styles.navTitle, 'h4')}>{nextProject.title}</span>
              <span className={clsx(styles.navCat, 'p-xs')}>{nextProject.category}</span>
              <div className={styles.navThumb}>
                <Image src={nextProject.img} fill sizes="(max-width: 812px) 92vw, 44vw" alt={nextProject.title} />
              </div>
            </Link>
          </div>

          <div className={styles.bottomBackRow}>
            <ButtonLink href="/projects" label="BACK TO PROJECTS" />
          </div>
        </nav>
      </article>
    </>
  );
}

export default CaseStudyView;
