import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import Link from 'next/link';
import MenuButton from '@src/components/dom/navbar/components/MenuButton';
import MenuLinks from '@src/components/dom/navbar/components/MenuLinks';
import LanguageSwitcher from '@src/components/dom/navbar/components/LanguageSwitcher';
import clsx from 'clsx';
import styles from '@src/components/dom/navbar/styles/index.module.scss';
import { useCallback, useRef } from 'react';
import useIsMobile from '@src/hooks/useIsMobile';
import { useRouter } from 'next/router';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';

import translations from '@src/constants/translations';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Navbar() {
  const isMobile = useIsMobile();
  const router = useRouter();
  const [lenis, language] = useStore(
    useShallow((state) => [state.lenis, state.language]),
  );
  const t = translations[language];

  const scrollToPosition = useCallback(
    (position, duration = 1.5) => {
      if (lenis) {
        lenis.scrollTo(position, {
          duration,
          force: true,
          easing: (time) => Math.min(1, 1.001 - 2 ** (-10 * time)),
          onComplete: () => {
            lenis.start();
          },
        });
      }
    },
    [lenis],
  );

  const headerRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    ScrollTrigger.create({
      start: 'top top',
      onUpdate: (self) => {
        if (self.direction === 1 && self.scroll() > 50) {
          gsap.to(header, {
            y: '-100%',
            opacity: 0,
            duration: 0.4,
            ease: 'power2.inOut',
          });
        } else if (self.direction === -1 || self.scroll() <= 50) {
          gsap.to(header, {
            y: '0%',
            opacity: 1,
            duration: 0.4,
            ease: 'power2.inOut',
          });
        }
      },
    });
  }, []);

  const goToTop = useCallback(() => {
    if (router.pathname === '/') {
      scrollToPosition(0);
    }
  }, [router.pathname, scrollToPosition]);

  return (
    <>
      <MenuLinks />

      <header ref={headerRef} className={styles.root} role="banner">
        <div className={styles.innerHeader}>
          <Link onClick={goToTop} aria-label="Go home" scroll={false} href="/">
            <h4 className={clsx('bold', 'h4')}>WASS</h4>
          </Link>

          <div className={styles.rightContainer}>
            {!isMobile && <LanguageSwitcher />}
            {!isMobile && (
              <ButtonLink
                href="mailto:mahdjoubi.wassim@gmail.com"
                label={t.navbar.getInTouch}
              />
            )}
            <MenuButton />
          </div>
        </div>
      </header>
    </>
  );
}

export default Navbar;
