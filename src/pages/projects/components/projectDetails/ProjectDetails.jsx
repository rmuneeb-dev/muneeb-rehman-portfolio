import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
/* eslint-disable react/no-array-index-key */
import clsx from 'clsx';
import styles from '@src/pages/projects/components/projectDetails/styles/projectDetails.module.scss';

function ProjectDetails({ project }) {
  return (
    <div className={styles.root}>
      {project.number ? (
        <div className="p-xs" style={{ letterSpacing: '0.14em', opacity: 0.72, marginBottom: '0.6rem' }}>
          {project.number} / 04 · {project.category}
        </div>
      ) : null}
      <h3 className={clsx(styles.title, 'h3')}>{project.title}</h3>
      {project.contribution ? (
        <h4 className={clsx(styles.date, 'p-l')} style={{ opacity: 0.82 }}>
          {project.contribution}
        </h4>
      ) : null}
      <div className={styles.others}>
        <div className={styles.desc}>
          {project.desc.map((des, index) => (
            <div className="p-l" key={`${project.title}-${index}`}>
              {des}
            </div>
          ))}
        </div>
        {project.liveLink ? (
          <div className={styles.buttonContainer}>
            <ButtonLink target href={project.liveLink} label="VISIT LIVE SITE" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
export default ProjectDetails;
