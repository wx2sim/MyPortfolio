/* eslint-disable react/jsx-props-no-spreading */
import { useEffect, useMemo, useRef } from 'react';
import CustomHead from '@src/components/dom/CustomHead';
import NextProject from '@src/pages/projects/components/nextProject/NextProject';
import ProjectDetails from '@src/pages/projects/components/projectDetails/ProjectDetails';
import ProjectImages from '@src/pages/projects/components/projectsImages/ProjectImages';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/projects/project.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import { useWindowSize } from '@darkroom.engineering/hamo';
import { supabase } from '@src/lib/supabaseClient';

function Page({ project, nextProject }) {
  const isMobile = useIsMobile();
  const rightContainerRef = useRef();
  const leftContainerRef = useRef();
  const [isLoading, setFluidColor] = useStore(
    useShallow((state) => [state.isLoading, state.setFluidColor]),
  );
  const windowSize = useWindowSize();

  const updateCSSVariables = (proj) => {
    if (!proj) return;
    gsap.set('html', {
      '--black': proj.primary_color || '#28282b',
      '--white': proj.secondary_color || '#f0f4f1',
      '--accentColor': proj.accent_color || '#f9f9f9',
      '--fillColor': proj.fill_color || '#f2ffbd',
      '--menuColor': proj.menu_color || '#28282b',
      '--menuFontColor': proj.menu_font_color || '#f0f4f1',
    });
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!isLoading && !isMobile) {
        ScrollTrigger.create({
          id: 'project',
          trigger: rightContainerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          pin: leftContainerRef.current,
          scrub: true,
          scroller: document?.querySelector('main'),
          invalidateOnRefresh: true,
          pinSpacing: false,
        });
      }
    });

    return () => {
      ctx.kill();
      ScrollTrigger.getById('project')?.kill();
    };
  }, [isMobile, isLoading, windowSize.width]);

  useEffect(() => {
    if (project) {
      updateCSSVariables(project);
      setFluidColor(project.fluid_color || '#d7d7d4');
    }
    return () => {
      updateCSSVariables({
        primary_color: '#28282b',
        secondary_color: '#f0f4f1',
        accent_color: '#f9f9f9',
        fill_color: '#f2ffbd',
        menu_color: '#28282b',
        menu_font_color: '#f0f4f1',
      });
      setFluidColor('#d7d7d4');
    };
  }, [project, setFluidColor]);

  const seo = useMemo(
    () => ({
      title: `WASS - ${project?.title || 'Project'}`,
      description: project?.description || 'Check out my work.',
      keywords: [
        `${project?.title} project`,
        'Software Engineering',
        'Wassim Mahdjoubi',
      ],
    }),
    [project],
  );

  if (!project) return null;

  return (
    <>
      <CustomHead {...seo} />
      <section className={clsx(styles.root, 'layout-grid-inner')}>
        <div ref={leftContainerRef} className={styles.leftContainer}>
          <ProjectDetails project={project} />
        </div>
        <div ref={rightContainerRef} className={styles.rightContainer}>
          <ProjectImages project={project} />
        </div>
      </section>
      {nextProject && <NextProject nextProject={nextProject} />}
    </>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.params;

  const { data: project, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', id)
    .single();

  if (error || !project) {
    return { notFound: true };
  }

  // Fetch next project for the footer
  const { data: nextProjects } = await supabase
    .from('projects')
    .select('*')
    .neq('id', project.id)
    .limit(1);

  return {
    props: {
      project,
      nextProject: nextProjects?.[0] || null,
    },
  };
}

export default Page;
