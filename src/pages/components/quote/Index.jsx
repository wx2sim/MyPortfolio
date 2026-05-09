import clsx from 'clsx';
import { useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import translations from '@src/constants/translations';
import styles from './styles/quote.module.scss';
import TextOpacity from '@src/components/animationComponents/textOpacity/Index';

function Quote() {
  const [isLoading, language] = useStore(useShallow((state) => [state.isLoading, state.language]));
  const t = translations[language].quote;

  const rootRef = useRef();
  const textRef = useRef();

  return (
    <section ref={rootRef} className={clsx(styles.root, 'layout-block-inner')}>
      <h3 ref={textRef} className={clsx(styles.text, 'h3', 'bidi-text')}>
        {!isLoading && (
          /* prettier-ignore */
          <TextOpacity textRef={textRef.current} trigger={rootRef.current}>
            {t.text}
          </TextOpacity>
        )}
      </h3>
    </section>
  );
}

export default Quote;
