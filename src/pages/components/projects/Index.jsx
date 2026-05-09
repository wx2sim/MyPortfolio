/* eslint-disable no-return-assign */
import { useEffect, useRef, useState } from 'react';
import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/components/projects/styles/projects.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import { useWindowSize } from '@darkroom.engineering/hamo';
import { supabase } from '@src/lib/supabaseClient';

function Projects() {
  const isMobile = useIsMobile();
  const windowSize = useWindowSize();
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));

  const [dbProjects, setDbProjects] = useState([]);
  const [fetching, setFetching] = useState(true);

  const rootRef = useRef();
  const projectRefs = useRef([]);

  useEffect(() => {
    async function fetchFeaturedProjects() {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(6);

        if (error) throw error;
        setDbProjects(data || []);
      } catch (err) {
        console.error('Error fetching projects for home:', err);
      } finally {
        setFetching(false);
      }
    }
    fetchFeaturedProjects();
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
      <section className={clsx(styles.titleContainer, 'layout-grid-inner')}>
        <h1 className={clsx(styles.title, 'h1')}>
          <AppearByWords>Selected Projects</AppearByWords>
        </h1>
      </section>

      <section
        ref={rootRef}
        id="projects"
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
                      <h6 className="h6">{project.date_year}</h6>
                      <h3 className="h3">{project.title}</h3>
                    </div>
                    <div className={styles.imageContainer}>
                      <Image
                        src={project.thumbnail_image}
                        fill
                        sizes="100%"
                        alt={project.title}
                      />
                    </div>
                  </div>
                </div>

                <div
                  ref={(el) => (projectRefs.current[index] = el)}
                  className={styles.canvas}
                >
                  <Image
                    priority
                    className={clsx(
                      index === 0 && styles.firstCard,
                      index === dbProjects.length - 1 && styles.lastCard,
                    )}
                    src={project.thumbnail_image}
                    fill
                    sizes="100%"
                    alt={project.title}
                  />
                </div>
              </Link>
            );
          })}
        </div>

        <div className={styles.buttonContainer}>
          <ButtonLink href="/projects" label="ALL PROJECTS" />
        </div>
      </section>
    </>
  );
}

export default Projects;
