import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import clsx from 'clsx';
import styles from '@src/pages/about/components/overview/styles/overview.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';

function Overview() {
  const isMobile = useIsMobile();

  return (
    <section className={clsx(styles.root, 'layout-grid-inner')}>
      <div className={styles.title}>
        {isMobile ? (
          <AppearTitle key="mobile-queto">
            <h3 className="h3">The front-end developer&apos;s role </h3>
            <h3 className="h3">
              is like a kind host, <span className="medium">ensuring</span>
            </h3>
            <h3 className="h3">
              visitors have a <span className="medium">smooth</span> and
            </h3>
            <h3 className="h3">
              <span className="medium">enjoyable</span> experience.
            </h3>
          </AppearTitle>
        ) : (
          <AppearTitle key="desktop-queto">
            <h3 className="h3">The front-end developer&apos;s role is like a</h3>
            <h3 className="h3">
              kind host, <span className="medium">ensuring</span> visitors have
            </h3>
            <h3 className="h3">
              a <span className="medium">smooth</span> and <span className="medium">enjoyable</span> experience.
            </h3>
          </AppearTitle>
        )}
      </div>
      <div className={clsx(styles.text, 'p-l', styles.myStory)}>
        <AppearTitle>
          <span>Some words</span>
        </AppearTitle>
      </div>
      <div className={styles.desc}>
        {!isMobile ? (
          <AppearTitle key="desktop-overview">
            <h6 className="h6">&ldquo;I design thoughtful digital experiences and build the</h6>
            <h6 className="h6">interactions behind them.&rdquo;</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>I&apos;m Muneeb Rehman, a UI/UX Designer × Frontend Developer based in</h6>
            <h6 className="h6">Lahore, Pakistan. My work sits at the intersection of interface design</h6>
            <h6 className="h6">and frontend engineering.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>From wireframing, user flows, and high-fidelity prototyping to building</h6>
            <h6 className="h6">responsive interfaces with HTML, CSS, JavaScript, Bootstrap, and React,</h6>
            <h6 className="h6">I focus on clarity, usability, and thoughtful interaction.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>Muneeb Rehman.</h6>
          </AppearTitle>
        ) : (
          <AppearTitle key="mobile-overview">
            <h6 className="h6">&ldquo;I design thoughtful digital experiences and build</h6>
            <h6 className="h6">the interactions behind them.&rdquo;</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>I&apos;m Muneeb Rehman, a UI/UX Designer × Frontend</h6>
            <h6 className="h6">Developer based in Lahore, Pakistan. My work sits at</h6>
            <h6 className="h6">the intersection of interface design and frontend</h6>
            <h6 className="h6">engineering.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>From wireframing, user flows, and high-fidelity</h6>
            <h6 className="h6">prototyping to building responsive interfaces with</h6>
            <h6 className="h6">HTML, CSS, JavaScript, Bootstrap, and React, I focus</h6>
            <h6 className="h6">on clarity, usability, and thoughtful interaction.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>Muneeb Rehman.</h6>
          </AppearTitle>
        )}
      </div>
    </section>
  );
}
export default Overview;
