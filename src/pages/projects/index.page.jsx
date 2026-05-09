/* eslint-disable react/jsx-props-no-spreading */
import { useEffect, useRef, useState } from 'react';
import CustomHead from '@src/components/dom/CustomHead';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/projects/projects.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import { useWindowSize } from '@darkroom.engineering/hamo';
import { supabase } from '@src/lib/supabaseClient';

const seo = {
  title: 'WASS - Projects',
  description:
    'Explore my portfolio to see a range of software engineering projects, from web applications to mobile apps.',
  keywords: [
    'WASS Projects',
    'Portfolio Showcase',
    'Software Engineering',
    'React',
    'Next.js',
    'Algeria',
  ],
};

function Page() {
  const isMobile = useIsMobile();
  const windowSize = useWindowSize();
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));

  const [dbProjects, setDbProjects] = useState([]);
  const [fetching, setFetching] = useState(true);

  const rootRef = useRef();
  const projectRefs = useRef([]);

  useEffect(() => {
    async function fetchAllProjects() {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setDbProjects(data || []);
      } catch (err) {
        console.error('Error fetching all projects:', err);
      } finally {
        setFetching(false);
      }
    }
    fetchAllProjects();
  }, []);

  const setupProjectAnimations = () => {
    const ctx = gsap.context(() => {
      if (!isLoading && dbProjects.length > 0) {
        projectRefs.current.slice(0, -1).forEach((projectRef, index) => {
          if (!projectRef) return;

          gsap.set(projectRef, { yPercent: 0 });
          gsap
            .timeline({
              scrollTrigger: {
                id: `projectRef-${index}`,
                trigger: rootRef.current,
                start: `top+=${windowSize.height * index}`,
                end: () => `+=${(dbProjects.length - 1) * windowSize.height}`,
                scrub: true,
                scroller: document?.querySelector('main'),
                invalidateOnRefresh: true,
              },
            })
            .to(projectRef, {
              yPercent: 100,
              stagger: 1,
            });
        });
      }
    });

    return ctx;
  };

  useIsomorphicLayoutEffect(() => {
    if (dbProjects.length > 0) {
      const ctx = setupProjectAnimations();
      return () => ctx.kill();
    }
    return undefined;
  }, [isLoading, windowSize.height, dbProjects]);

  if (fetching) return null;

  return (
    <>
      <CustomHead {...seo} />
      <section className={clsx(styles.titleContainer, 'layout-block-inner')}>
        <h1 className={clsx(styles.title, 'h1')}>All Projects</h1>
      </section>
      <section
        ref={rootRef}
        className={clsx(styles.root, 'layout-block-inner')}
      >
        <div className={styles.innerContainer}>
          {dbProjects.map((project, index) => {
            const isLast = index === dbProjects.length - 1;
            let heightValue = `${200 + 100 * index}svh`;
            if (isLast) {
              heightValue = isMobile ? '100svh' : '200svh';
            }
            let topValue = isMobile ? '-50svh' : '-100svh';
            if (index === 0) {
              topValue = '0px';
            }

            return (
              <Link
                aria-label={`Go ${project.title}`}
                id={project.id}
                key={project.id}
                scroll={false}
                href={`/projects/${project.slug}`}
                className={clsx(styles.card)}
              >
                <div
                  style={{ height: heightValue, top: topValue }}
                  className={styles.projectsWrap}
                >
                  <div className={clsx(styles.container, 'layout-grid-inner')}>
                    <div className={styles.projectsDetails}>
                      <h6 className={clsx(styles.text, 'h6')}>
                        {project.date_year}
                      </h6>
                      <h3 className={clsx(styles.text, 'h3')}>
                        {project.title}
                      </h3>
                    </div>
                    <div className={styles.imageContainer}>
                      <Image
                        priority={index === 0}
                        sizes="100%"
                        src={project.thumbnail_image}
                        fill
                        alt={project.title}
                      />
                    </div>
                  </div>
                </div>
                <div
                  ref={(el) => {
                    projectRefs.current[index] = el;
                  }}
                  className={styles.canvas}
                >
                  <Image
                    priority={index === 0}
                    sizes="100%"
                    className={clsx(
                      index === 0 && styles.firstCard,
                      isLast && styles.lastCard,
                    )}
                    src={project.thumbnail_image}
                    fill
                    alt={project.title}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Page;
