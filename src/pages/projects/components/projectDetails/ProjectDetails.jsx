import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
/* eslint-disable react/no-array-index-key */
import clsx from 'clsx';
import styles from '@src/pages/projects/components/projectDetails/styles/projectDetails.module.scss';

function ProjectDetails({ project }) {
  const descriptions = project?.description || project?.desc || [];
  const date = project?.date_year || project?.date || '';
  const liveLink = project?.live_link || project?.liveLink || null;

  return (
    <div className={styles.root}>
      <h3 className={clsx(styles.title, 'h3')}>{project?.title}</h3>
      <h4 className={clsx(styles.date, 'h4')}>({date})</h4>
      <div className={styles.others}>
        <div className={styles.desc}>
          {descriptions.map((des, index) => (
            <div className="p-l" key={`${project?.title}-${index}`}>
              {des}
            </div>
          ))}
        </div>
        {liveLink ? (
          <div className={styles.buttonContainer}>
            <ButtonLink target href={liveLink} label="VISIT LIVE SITE" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
export default ProjectDetails;
