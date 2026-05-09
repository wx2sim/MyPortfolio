import PerspectiveText from '@src/components/animationComponents/perspectiveText/Index';
import clsx from 'clsx';
import styles from '@src/components/dom/navbar/styles/menuButton.module.scss';
import { useCallback } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import translations from '@src/constants/translations';

function MenuButton() {
  const [setIsMenuOpen, lenis, isLoading, language] = useStore(
    useShallow((state) => [
      state.setIsMenuOpen,
      state.lenis,
      state.isLoading,
      state.language,
    ]),
  );
  const t = translations[language].navbar;

  const handleClick = useCallback(() => {
    if (!isLoading) {
      setIsMenuOpen(true);
      lenis.stop();
    }
  }, [isLoading, setIsMenuOpen, lenis]);

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Open Menu"
      aria-expanded={false}
      aria-controls="menu"
      className={clsx('p-xs', styles.button)}
    >
      <PerspectiveText label={t.menu} className={clsx('p-x', styles.label)} />
    </button>
  );
}

export default MenuButton;
