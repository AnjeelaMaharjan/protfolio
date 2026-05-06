import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function PageLoader({ onComplete }: { onComplete: () => void }) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const letters = lettersRef.current.filter(Boolean);
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.inOut',
          onComplete: () => {
            setVisible(false);
            onComplete();
          },
        });
      },
    });

    tl.fromTo(
      letters,
      { y: '100%', opacity: 0 },
      {
        y: '0%',
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.08,
      }
    );

    tl.to({}, { duration: 0.3 }); // pause

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  if (!visible) return null;

  const name = 'Anjeela';

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="overflow-hidden">
        <div
          className="font-display font-bold flex"
          style={{
            fontSize: 'clamp(36px, 6vw, 72px)',
            color: 'var(--text-primary)',
            lineHeight: 1.1,
          }}
        >
          {name.split('').map((letter, i) => (
            <span
              key={i}
              ref={(el) => { lettersRef.current[i] = el; }}
              className="inline-block"
            >
              {letter}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
