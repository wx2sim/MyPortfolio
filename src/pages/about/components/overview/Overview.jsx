import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import clsx from 'clsx';
import styles from '@src/pages/about/components/overview/styles/overview.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import translations from '@src/constants/translations';

function Overview() {
  const isMobile = useIsMobile();
  const [language] = useStore(useShallow((state) => [state.language]));
  const t = translations[language].aboutPage.overview;

  return (
    <section className={clsx(styles.root, 'layout-grid-inner')}>
      <div className={styles.title}>
        {isMobile ? (
          <AppearTitle key="mobile-queto">
            <h3 className="h3">{t.quote1}</h3>
            <h3 className="h3">{t.quote2}</h3>
            <h3 className="h3">
              {t.quote3.split(' ')[0]}{' '}
              <span className="medium">{t.quote3.split(' ')[1]}</span>
            </h3>
            <h3 className="h3">
              {t.quote4.split(' ')[0]}{' '}
              <span className="medium">{t.quote4.split(' ')[1]}</span>.
            </h3>
          </AppearTitle>
        ) : (
          <AppearTitle key="desktop-queto">
            <h3 className="h3">
              {t.quote1} {t.quote2}
            </h3>
            <h3 className="h3">
              {t.quote3.split(' ')[0]}{' '}
              <span className="medium">{t.quote3.split(' ')[1]}</span>{' '}
              {t.quote4.split(' ')[0]}
            </h3>
            <h3 className="h3">
              <span className="medium">{t.quote4.split(' ')[1]}</span>.
            </h3>
          </AppearTitle>
        )}
      </div>
      <div className={clsx(styles.text, 'p-l', styles.myStory)}>
        <AppearTitle>
          <span>{t.philosophy}</span>
        </AppearTitle>
      </div>
      <div className={styles.desc}>
        <AppearTitle key={`${language}-overview`}>
          <h6 className="h6">{t.bio1}</h6>

          <h6 className={clsx(styles.paddingTop, 'h6')}>{t.bio2}</h6>

          <h6 className={clsx(styles.paddingTop, 'h6')}>{t.bio3}</h6>

          <h6 className={clsx(styles.paddingTop, 'h6')}>{t.bio4}</h6>
          <h6 className={clsx(styles.paddingTop, 'h6')}>Wassim Mahdjoubi.</h6>
        </AppearTitle>
      </div>
    </section>
  );
}
export default Overview;
