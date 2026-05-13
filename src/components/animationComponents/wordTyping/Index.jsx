import { useRef } from 'react';
import { gsap } from 'gsap';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import useIntersected from '@src/hooks/useIntersected';

export default function WordTyping({ text, className }) {
  const containerRef = useRef(null);
  const intersected = useIntersected(containerRef);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const words = containerRef.current.querySelectorAll('.typing-word');
      
      if (intersected) {
        gsap.to(words, {
          opacity: 1,
          duration: 0.05,
          stagger: 0.04, // fast word-by-word
          ease: 'none',
        });
      } else {
        gsap.set(words, { opacity: 0 });
      }
    });

    return () => ctx.revert();
  }, [intersected, text]);

  return (
    <div ref={containerRef} className={className}>
      {text.split(' ').map((word, i) => (
        <span key={i} className="typing-word" style={{ opacity: 0, display: 'inline-block', marginRight: '0.25em' }}>
          {word}
        </span>
      ))}
    </div>
  );
}
