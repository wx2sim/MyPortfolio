import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Image from 'next/image';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/components/about/styles/about.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import translations from '@src/constants/translations';
import { useRef } from 'react';

function About() {
  const isMobile = useIsMobile();
  const [language] = useStore(useShallow((state) => [state.language]));
  const t = translations[language].about;

  const rootRef = useRef();
  const animatedImageRef = useRef();

  const setupScrollAnimation = () => {
    const ctx = gsap.context(() => {
      gsap.set(animatedImageRef.current, { top: !isMobile ? '-20vw' : '0' });
      if (!isMobile) {
        gsap.to(animatedImageRef.current, {
          top: '20vw',
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            scroller: document?.querySelector('main'),
            invalidateOnRefresh: true,
          },
        });
      }
    });

    return ctx;
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = setupScrollAnimation();
    return () => ctx.kill();
  }, [isMobile]);

  const renderImageContainer = () => (
    <div className={styles.imageContainer}>
      <Image
        priority
        src="/WASSIM/front.webp"
        width={954}
        height={960}
        alt="Wassim Mahdjoubi front"
      />
    </div>
  );

  return (
    <section ref={rootRef} className={styles.root}>
      <div className={clsx(styles.nameContainer, 'layout-block-inner')}>
        <AppearTitle key={language}>
          <h1 className={clsx('h1', 'medium', styles.greeting)}>{t.hey}</h1>
          <h1 className={clsx('h1', 'medium', styles.name)}>{t.wassim}</h1>
        </AppearTitle>
      </div>

      <div className={clsx(styles.container, 'layout-grid-inner')}>
        {isMobile ? renderImageContainer() : null}
        <div className={clsx(styles.descWrapper)} ref={animatedImageRef}>
          <AppearTitle key={language}>
            <div className="p-l bidi-text">{t.desc1}</div>

          </AppearTitle>
        </div>
        {!isMobile ? renderImageContainer() : null}
        <div className={clsx(styles.descWrapperBottom)}>
          {!isMobile ? (
            <AppearTitle key={`desktop-descWrapperBottom-${language}`}>
              <h6 className="h6 bidi-text">
                {t.desc2}
              </h6>

            </AppearTitle>
          ) : (
            <AppearTitle key={`mobile-descWrapperBottom-${language}`}>
              <h6 className="h6 bidi-text">
                {' '}
                {t.desc2}
              </h6>

            </AppearTitle>
          )}
          <div className={clsx(styles.buttonContainer)}>
            <ButtonLink href="/about" label={t.button} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
