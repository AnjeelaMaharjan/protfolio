import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Download, ArrowRight, Mail } from 'lucide-react';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 1.8 });

    if (nameRef.current) {
      tl.fromTo(
        nameRef.current,
        { opacity: 0, y: 80, clipPath: 'inset(100% 0 0 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0 0 0 0)', duration: 1.2, ease: 'power3.out' },
        0.2
      );
    }

    if (taglineRef.current) {
      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        0.6
      );
    }

    if (summaryRef.current) {
      tl.fromTo(
        summaryRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        0.8
      );
    }

    if (buttonsRef.current) {
      const btns = buttonsRef.current.children;
      tl.fromTo(
        btns,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.1 },
        1.0
      );
    }

    if (scrollIndicatorRef.current) {
      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        1.4
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    const indicator = scrollIndicatorRef.current;
    if (!indicator) return;

    const anim = gsap.to(indicator, {
      y: 12,
      duration: 1.5,
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: true,
    });

    const handleScroll = () => {
      if (window.scrollY > 50) {
        gsap.to(indicator, { opacity: 0, duration: 0.3 });
      } else {
        gsap.to(indicator, { opacity: 1, duration: 0.3 });
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      anim.kill();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col items-center justify-center min-h-screen px-4"
    >
      <div className="flex flex-col items-center text-center max-w-[900px]">
        <h1
          ref={nameRef}
          className="font-display font-bold opacity-0"
          style={{
            fontSize: 'clamp(48px, 8vw, 96px)',
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: 'var(--text-primary)',
          }}
        >
          Anjeela Maharjan
        </h1>

        <p
          ref={taglineRef}
          className="font-medium uppercase opacity-0 mt-6"
          style={{
            fontSize: 'clamp(14px, 1.5vw, 18px)',
            color: 'var(--text-secondary)',
            letterSpacing: '0.05em',
          }}
        >
          Aspiring React Native Developer | React | TypeScript | UI/UX Enthusiast
        </p>

        <p
          ref={summaryRef}
          className="opacity-0 mt-5"
          style={{
            fontSize: 'clamp(16px, 1.5vw, 20px)',
            lineHeight: 1.6,
            color: 'var(--text-secondary)',
            maxWidth: '560px',
          }}
        >
          Passionate developer transitioning into mobile app development with experience in React, TypeScript, Laravel, and UI design.
        </p>

        <div ref={buttonsRef} className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <a
            href="/react-native_cv.pdf"
            download
            className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-medium rounded-full transition-all duration-300 hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--accent)',
              color: '#fff',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--accent-warm)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 0 30px var(--accent-soft)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--accent)';
              (e.currentTarget as HTMLElement).style.boxShadow = 'none';
            }}
          >
            <Download size={18} />
            Download CV
          </a>

          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-medium rounded-full transition-all duration-300 hover:-translate-y-0.5"
            style={{
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--accent-soft)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
              (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
              (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
            }}
          >
            View Projects
            <ArrowRight size={18} />
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-base font-medium transition-colors duration-300"
            style={{ color: 'var(--text-secondary)' }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
            }}
          >
            <Mail size={18} />
            Contact Me
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 hidden md:block"
      >
        <div
          className="mx-auto"
          style={{
            width: '1px',
            height: '40px',
            backgroundColor: 'var(--text-tertiary)',
          }}
        />
      </div>
    </section>
  );
}
