import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import styles from '@src/pages/projects/components/nextProject/styles/nextProject.module.scss';

function NextProject({ nextProject }) {
  const title = nextProject?.title || 'Next Project';
  const date = nextProject?.date_year || nextProject?.date || '';
  const slug = nextProject?.slug || '';
  const img = nextProject?.thumbnail_image || nextProject?.img || '';

  return (
    <>
      <section className={clsx(styles.titleContainer, 'layout-block-inner')}>
        <h1 className={clsx(styles.title, 'h1')}>
          <AppearByWords>Next Project</AppearByWords>
        </h1>
      </section>
      <section className={clsx(styles.nextRoot, 'layout-block-inner')}>
        <div className={styles.innerContainer}>
          <Link
            aria-label={`Go ${title}`}
            id={nextProject?.id}
            scroll={false}
            href={`/projects/${slug}`}
            className={clsx(styles.card)}
          >
            <div className={styles.projectsWrap}>
              <div className={clsx(styles.container, 'layout-grid-inner')}>
                <div className={styles.projectsDetails}>
                  <h6 className={clsx(styles.text, 'h6')}>{date}</h6>

                  <h3 className={clsx(styles.text, 'h3')}>{title}</h3>
                </div>
                <div className={styles.imageContainer}>
                  <Image priority sizes="100%" src={img} fill alt={title} />
                </div>
              </div>
            </div>

            <div className={styles.canvas}>
              <Image priority sizes="100%" src={img} fill alt={title} />
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
export default NextProject;
