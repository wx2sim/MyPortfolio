import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import Badge from '@src/pages/components/career/components/Badge';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/components/career/styles/career.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import translations from '@src/constants/translations';
import { useRef } from 'react';
import { useWindowSize } from '@darkroom.engineering/hamo';

function Career() {
  const isMobile = useIsMobile();
  const [language] = useStore(useShallow((state) => [state.language]));
  const t = translations[language].career;

  const textRefs = useRef([]);
  const badgeRefs = useRef([]);
  const rootRef = useRef();
  const windowSize = useWindowSize();

  const setupScrollAnimation = () => {
    const ctx = gsap.context(() => {
      if (!isMobile) {
        const vw = (coef) => windowSize.height * (coef / 100);
        textRefs.current.forEach((textRef, index) => {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: rootRef.current,
                start:
                  index === 0
                    ? `top-=${vw(35)}`
                    : `top+=${vw(35 + 5.5555556 * index)}`,
                end:
                  index === 0
                    ? `bottom-=${vw(35 + 5.5555556 * index)}`
                    : `bottom+=${vw(25)}`,
                toggleActions: 'play none reverse none',
                scrub: true,
                scroller: document?.querySelector('main'),
                invalidateOnRefresh: true,
              },
            })
            .to(textRef, {
              top: `${10 + 30 * index + 5.5555556 * index}vw`,
            });
        });
      }
    });

    return ctx;
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = setupScrollAnimation(textRefs, rootRef, windowSize, isMobile);
    return () => ctx.kill();
  }, [isMobile, windowSize.height]);

  return (
    <section ref={rootRef} className={clsx(styles.root, 'layout-grid-inner')}>
      <h1 className={clsx(styles.sectionTitle, 'h1')}>
        <AppearByWords>{t.title}</AppearByWords>
      </h1>
      {isMobile ? <div className={styles.mobileEmpty} /> : null}
      {isMobile ? (
        <div className={styles.mobileCount}>
          <AppearTitle>2024 - Present</AppearTitle>
        </div>
      ) : null}
      <div
        ref={(el) => {
          badgeRefs.current[0] = el;
        }}
        className={styles.first}
      >
        <Badge name="FullStackEngineer" />
      </div>
      {isMobile ? <div className={styles.mobileEmptySecond} /> : null}
      {isMobile ? (
        <div className={styles.textMobile}>
          <AppearTitle>
            <h4 className={clsx('h4', 'bold')}>Full Stack Software Engineer</h4>
          </AppearTitle>
          <AppearTitle>
            <div className="p-l">Working as a freelance engineer, I architect</div>
            <div className="p-l">and deploy robust, end-to-end solutions.</div>
            <div className="p-l">Utilizing modern frameworks like the MERN</div>
            <div className="p-l">stack, Next.js, and Flutter, I build highly</div>
            <div className="p-l">optimized web and mobile applications,</div>
            <div className="p-l">ensuring seamless user experiences and</div>
            <div className="p-l">efficient backend performance.</div>
          </AppearTitle>
        </div>
      ) : null}
      {!isMobile ? (
        <>
          <div className={styles.firstEmpty} />
          <div
            ref={(el) => {
              textRefs.current[0] = el;
            }}
            className={styles.firstText}
          >
            <AppearTitle>
              <h6 className="h6">2024 - Present</h6>
            </AppearTitle>
            <AppearTitle>
              <h4 className={clsx('h4', 'bold', styles.title)}>
                Full Stack Software Engineer
              </h4>
            </AppearTitle>
            <AppearTitle>
              <div className="p-l">Working as a freelance engineer, I architect</div>
              <div className="p-l">and deploy robust, end-to-end solutions.</div>
              <div className="p-l">Utilizing modern frameworks like the MERN</div>
              <div className="p-l">stack, Next.js, and Flutter, I build highly</div>
              <div className="p-l">optimized web and mobile applications,</div>
              <div className="p-l">ensuring seamless user experiences and</div>
              <div className="p-l">efficient backend performance.</div>
            </AppearTitle>
          </div>
        </>
      ) : null}
      {!isMobile ? <div className={styles.secondEmpty} /> : null}
      {isMobile ? <div className={styles.mobileEmpty} /> : null}
      {isMobile ? (
        <div className={styles.mobileCount}>
          <AppearTitle>2020 - 2022</AppearTitle>
        </div>
      ) : null}
      <div
        ref={(el) => {
          badgeRefs.current[1] = el;
        }}
        className={styles.second}
      >
        <Badge name="MasterDegree" />
      </div>
      {isMobile ? <div className={styles.mobileEmptySecond} /> : null}
      {isMobile ? (
        <div className={styles.textMobile}>
          <AppearTitle>
            <h4 className={clsx('h4', 'bold')}>Master Degree</h4>
          </AppearTitle>
          <AppearTitle>
            <div className="p-l">Deepened my academic and practical expertise</div>
            <div className="p-l">by specializing in Systems Engineering and</div>
            <div className="p-l">Web Technology. During this time, I honed</div>
            <div className="p-l">my ability to approach development with a</div>
            <div className="p-l">systems-thinking mindset, learning how to</div>
            <div className="p-l">design clean architectures and bridge the gap</div>
            <div className="p-l">between complex logic and user design.</div>
          </AppearTitle>
        </div>
      ) : null}
      {!isMobile ? (
        <>
          <div
            ref={(el) => {
              textRefs.current[1] = el;
            }}
            className={styles.secondText}
          >
            <AppearTitle>
              <h6 className="h6">2020 - 2022</h6>
            </AppearTitle>
            <AppearTitle>
              <h4 className={clsx('h4', 'bold', styles.title)}>
                Master Degree
              </h4>
            </AppearTitle>
            <AppearTitle>
              <div className="p-l">Deepened my academic and practical expertise</div>
              <div className="p-l">by specializing in Systems Engineering and</div>
              <div className="p-l">Web Technology. During this time, I honed</div>
              <div className="p-l">my ability to approach development with a</div>
              <div className="p-l">systems-thinking mindset, learning how to</div>
              <div className="p-l">design clean architectures and bridge the gap</div>
              <div className="p-l">between complex logic and user design.</div>
            </AppearTitle>
          </div>
          <div className={styles.fourthEmpty} />
        </>
      ) : null}
      {isMobile ? <div className={styles.mobileEmpty} /> : null}
      {isMobile ? (
        <div className={styles.mobileCount}>
          <AppearTitle>2016 - 2020</AppearTitle>
        </div>
      ) : null}
      <div
        ref={(el) => {
          badgeRefs.current[2] = el;
        }}
        className={styles.third}
      >
        <Badge name="BechlorDegree" />
      </div>
      {isMobile ? <div className={styles.mobileEmptySecond} /> : null}
      {isMobile ? (
        <div className={styles.textMobile}>
          <AppearTitle>
            <h4 className={clsx('h4', 'bold')}>Bachelor Degree in CS</h4>
          </AppearTitle>
          <AppearTitle>
            <div className="p-l">Established a strong foundational knowledge</div>
            <div className="p-l">in computer science principles, algorithms,</div>
            <div className="p-l">and software architecture. This period</div>
            <div className="p-l">ignited my passion for programming and</div>
            <div className="p-l">problem-solving, setting the technical</div>
            <div className="p-l">groundwork for my future specialization</div>
            <div className="p-l">in complex systems and web applications.</div>
          </AppearTitle>
        </div>
      ) : null}
      {!isMobile ? (
        <>
          <div className={styles.fifthEmpty} />
          <div
            ref={(el) => {
              textRefs.current[2] = el;
            }}
            className={styles.thirdText}
          >
            <AppearTitle>
              <h6 className="h6">2016 - 2020</h6>
            </AppearTitle>
            <AppearTitle>
              <h4 className={clsx('h4', 'bold', styles.title)}>
                Bachelor Degree in CS
              </h4>
            </AppearTitle>
            <AppearTitle>
              <div className="p-l">Established a strong foundational knowledge</div>
              <div className="p-l">in computer science principles, algorithms,</div>
              <div className="p-l">and software architecture. This period</div>
              <div className="p-l">ignited my passion for programming and</div>
              <div className="p-l">problem-solving, setting the technical</div>
              <div className="p-l">groundwork for my future specialization</div>
              <div className="p-l">in complex systems and web applications.</div>
            </AppearTitle>
          </div>
        </>
      ) : null}
    </section>
  );
}

export default Career;
