import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/components/clients/styles/clients.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useRef } from 'react';

const EXPERIENCES = [
  {
    number: '01',
    companyLines: ['ACE MONEY', 'TRANSFER'],
    companyFull: 'ACE Money Transfer',
    position: 'Frontend Developer',
    duration: '1 Year',
    tags: ['Frontend Development'],
    variant: 'dark',
    reverse: false,
  },
  {
    number: '02',
    companyLines: ['TEMOK', 'TECHNOLOGIES'],
    companyFull: 'Temok Technologies',
    position: 'UI/UX Designer × Frontend Developer',
    duration: '1 Year Total',
    tags: ['UI/UX Design', 'Frontend Development'],
    variant: 'light',
    reverse: true,
  },
  {
    number: '03',
    companyLines: ['BITSLAB', 'STUDIO'],
    companyFull: 'Bitslab Studio',
    position: 'UI/UX Design Intern',
    duration: '3 Months',
    tags: ['UI/UX Design', 'Internship'],
    variant: 'dark',
    reverse: false,
  },
];

function Clients() {
  const isMobile = useIsMobile();
  const rootRef = useRef(null);
  const rowRefs = useRef([]);

  useIsomorphicLayoutEffect(() => {
    const scroller = document?.querySelector('main');
    const ctx = gsap.context(() => {
      rowRefs.current.filter(Boolean).forEach((row) => {
        gsap.fromTo(
          row,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 86%',
              toggleActions: 'play none none none',
              scroller,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    });

    return () => ctx.kill();
  }, [isMobile]);

  return (
    <section ref={rootRef} className={clsx(styles.root, 'layout-block-inner')}>
      <div className={styles.header}>
        <div className={styles.labelRow}>
          <span className={styles.labelDot} aria-hidden="true" />
          <span className={clsx('p-x', styles.sectionLabel)}>PROFESSIONAL EXPERIENCE</span>
        </div>
        <h1 className={clsx(styles.sectionTitle, 'h1')}>
          <AppearByWords>Experience</AppearByWords>
        </h1>
      </div>

      <div className={styles.list}>
        {EXPERIENCES.map((exp, index) => {
          const isReversed = !isMobile && exp.reverse;

          const typoPlate = (
            <div className={clsx(styles.plate, exp.variant === 'dark' ? styles.plateDark : styles.plateLight, isReversed ? styles.plateRight : styles.plateLeft)}>
              <div className={styles.plateTop}>
                <span className={clsx('p-x', styles.plateIndex)}>{exp.number}</span>
                <span className={clsx('p-xs', styles.plateMeta)}>{exp.duration}</span>
              </div>
              <div className={styles.companyWordmark} aria-label={exp.companyFull}>
                {exp.companyLines.map((line) => (
                  <span key={line} className={styles.companyLine}>
                    {line}
                  </span>
                ))}
              </div>
              <div className={styles.plateBottom} aria-hidden="true">
                <span className={styles.plateRule} />
                <span className={styles.watermarkNumber}>{exp.number}</span>
              </div>
            </div>
          );

          const infoColumn = (
            <div className={clsx(styles.infoCol, isReversed ? styles.infoLeft : styles.infoRight)}>
              <div className={styles.infoTopRow}>
                <span className={clsx('p-l', 'bold', styles.infoNumber)}>{exp.number}</span>
                <span className={styles.infoDash} aria-hidden="true" />
                <span className={clsx('p-x', styles.infoDuration)}>{exp.duration}</span>
              </div>

              <AppearTitle>
                <h3 className={clsx('h4', 'bold', styles.infoCompany)}>{exp.companyFull}</h3>
              </AppearTitle>

              <p className={clsx('h6', styles.infoPosition)}>{exp.position}</p>

              <div className={styles.tagRow}>
                {exp.tags.map((tag, tagIdx) => (
                  <span key={tag} className={clsx('p-xs', styles.tag)}>
                    {tagIdx > 0 && (
                      <span className={styles.tagSep} aria-hidden="true">
                        ·
                      </span>
                    )}
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );

          return (
            <article
              key={exp.number}
              ref={(el) => {
                rowRefs.current[index] = el;
              }}
              className={clsx(styles.entry, isReversed && styles.entryReverse)}
            >
              {isReversed ? (
                <>
                  {infoColumn}
                  {typoPlate}
                </>
              ) : (
                <>
                  {typoPlate}
                  {infoColumn}
                </>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Clients;
