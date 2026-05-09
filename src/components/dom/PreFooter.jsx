import FruitNinja from '@src/components/dom/prefooter/Index';
import clsx from 'clsx';
import styles from '@src/components/dom/styles/preFooter.module.scss';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import translations from '@src/constants/translations';

function PreFooter() {
  const [language] = useStore(useShallow((state) => [state.language]));
  const t = translations[language].prefooter;

  return (
    <section className={clsx(styles.root, 'layout-block-inner')}>
      <div className={styles.textsContainer}>
        <div>
          <h2 className="h1">{t.title}</h2>
          <h2 className="h1">{t.subtitle}</h2>
          <h2 className="h1">{t.challenge}</h2>
        </div>
        <div>
          <h6 className="h6">{t.desc}</h6>
        </div>
      </div>

      <div className={styles.canvas}>
        <FruitNinja />
      </div>
    </section>
  );
}

export default PreFooter;
