import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    date: '2022',
    title: 'Graphic Design Intern',
    company: 'Auxfin Nepal Ltd.',
    description:
      'Designed banners, icons, and digital promotional materials. Collaborated with team members on branding and UI-related design tasks, gaining hands-on experience in visual communication and user-focused design.',
    active: false,
  },
  {
    date: 'Present',
    title: 'Aspiring React Native Developer',
    company: 'Seeking Internship Opportunities',
    description:
      'Currently focused on mastering React Native, mobile UI design, and API integration. Building personal projects and contributing to open-source to strengthen mobile development skills while actively seeking a React Native internship role.',
    active: true,
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!headingRef.current) return;
    const els = headingRef.current.children;
    gsap.fromTo(
      els,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  useEffect(() => {
    if (!lineRef.current) return;
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 1,
        ease: 'power2.out',
        transformOrigin: 'top',
        scrollTrigger: {
          trigger: lineRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  useEffect(() => {
    itemsRef.current.forEach((item, i) => {
      if (!item) return;
      const node = item.querySelector('.timeline-node');
      const card = item.querySelector('.timeline-card');

      if (node) {
        gsap.fromTo(
          node,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (card) {
        gsap.fromTo(
          card,
          { opacity: 0, x: 30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: i * 0.2,
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative"
      style={{ padding: 'var(--section-padding)' }}
    >
      {/* Subtle left glow */}
      <div
        className="absolute left-0 top-1/4 w-[200px] h-1/2 pointer-events-none hidden md:block"
        style={{
          background: 'linear-gradient(180deg, var(--accent-soft) 0%, transparent 100%)',
          opacity: 0.5,
        }}
      />

      <div
        className="relative mx-auto"
        style={{
          maxWidth: '800px',
          padding: '0 var(--container-padding)',
        }}
      >
        <div ref={headingRef} className="text-center mb-12">
          <p
            className="font-medium uppercase mb-4"
            style={{
              fontSize: '12px',
              color: 'var(--text-tertiary)',
              letterSpacing: '0.08em',
            }}
          >
            EXPERIENCE
          </p>
          <h2
            className="font-semibold"
            style={{
              fontSize: 'clamp(28px, 4vw, 48px)',
              color: 'var(--text-primary)',
            }}
          >
            My Professional Journey
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div
            ref={lineRef}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 md:-translate-x-1/2"
            style={{
              width: '2px',
              backgroundColor: 'var(--border)',
            }}
          />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, i) => (
              <div
                key={i}
                ref={(el) => { itemsRef.current[i] = el; }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Node */}
                <div className="timeline-node absolute left-4 md:left-1/2 -translate-x-1/2 z-10 flex-shrink-0">
                  <div
                    className="rounded-full"
                    style={{
                      width: '16px',
                      height: '16px',
                      backgroundColor: 'var(--accent)',
                      border: '4px solid var(--bg-primary)',
                    }}
                  />
                </div>

                {/* Date badge */}
                <div
                  className={`hidden md:block w-1/2 ${
                    i % 2 === 0 ? 'text-right pr-12' : 'text-left pl-12'
                  }`}
                >
                  <span
                    className="font-medium"
                    style={{
                      fontSize: '14px',
                      color: 'var(--text-tertiary)',
                    }}
                  >
                    {exp.date}
                  </span>
                </div>

                {/* Card */}
                <div
                  className={`timeline-card ml-10 md:ml-0 md:w-1/2 ${
                    i % 2 === 0 ? 'md:pl-12' : 'md:pr-12'
                  }`}
                >
                  <div
                    className="transition-all duration-400 hover:-translate-y-1.5"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      border: `1px solid ${exp.active ? 'var(--accent-soft)' : 'var(--border)'}`,
                      borderRadius: 'var(--card-radius)',
                      padding: 'var(--card-padding)',
                      boxShadow: '0 4px 24px var(--shadow-color)',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px var(--shadow-color)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px var(--shadow-color)';
                    }}
                  >
                    <span
                      className="font-medium md:hidden"
                      style={{
                        fontSize: '14px',
                        color: 'var(--text-tertiary)',
                      }}
                    >
                      {exp.date}
                    </span>
                    <h3
                      className="font-semibold mt-1 md:mt-0"
                      style={{
                        fontSize: '20px',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {exp.title}
                    </h3>
                    <p
                      className="font-medium mt-1"
                      style={{
                        fontSize: '16px',
                        color: 'var(--accent)',
                      }}
                    >
                      {exp.company}
                    </p>
                    <p
                      className="mt-2"
                      style={{
                        fontSize: '16px',
                        lineHeight: 1.6,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
