import { useState, useRef, useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import styles from '../styles/languageSwitcher.module.scss';
import clsx from 'clsx';


const languages = [
  { code: 'en', label: 'EN', flag: '🇺🇸' },
  { code: 'fr', label: 'FR', flag: '🇫🇷' },
  { code: 'ar', label: 'AR', flag: '🇩🇿' },
  { code: 'de', label: 'DE', flag: '🇩🇪' },
];

function LanguageSwitcher() {
  const [language, setLanguage] = useStore(
    useShallow((state) => [state.language, state.setLanguage]),
  );
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLang =
    languages.find((l) => l.code === language) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={styles.container} ref={dropdownRef}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={styles.flag}>{currentLang.flag}</span>
        <span className={styles.label}>{currentLang.label}</span>
      </button>

      {isOpen && (
        <ul className={styles.dropdown} role="listbox">
          {languages.map((lang) => (
            <li
              key={lang.code}
              role="option"
              aria-selected={language === lang.code}
            >
              <button
                type="button"
                className={clsx(
                  styles.option,
                  language === lang.code && styles.active,
                )}
                onClick={() => {
                  setLanguage(lang.code);
                  setIsOpen(false);
                }}
              >
                <span className={styles.flag}>{lang.flag}</span>
                <span>{lang.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LanguageSwitcher;
