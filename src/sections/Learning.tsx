import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Smartphone, Palette, Plug, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const learnings = [
  {
    icon: Smartphone,
    title: 'React Native',
    description:
      'Building cross-platform mobile apps with React Native, Expo, and component-based architecture. Learning navigation, state management, and native module integration.',
  },
  {
    icon: Palette,
    title: 'Mobile UI Design',
    description:
      'Crafting intuitive, accessible mobile interfaces. Studying platform design guidelines, gesture patterns, and responsive layouts for all screen sizes.',
  },
  {
    icon: Plug,
    title: 'API Integration',
    description:
      'Connecting mobile apps to RESTful and GraphQL APIs. Implementing authentication flows, data fetching, caching strategies, and real-time updates.',
  },
  {
    icon: Rocket,
    title: 'App Deployment',
    description:
      'Learning the complete deployment pipeline — Expo EAS builds, App Store and Play Store submission processes, CI/CD for mobile, and beta testing with TestFlight.',
  },
];

export default function Learning() {
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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
    if (!cardsRef.current) return;
    const cards = cardsRef.current.children;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <section
      id="learning"
      className="relative"
      style={{ padding: 'var(--section-padding)' }}
    >
      <div
        className="mx-auto"
        style={{
          maxWidth: 'var(--container-max)',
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
            LEARNING
          </p>
          <h2
            className="font-semibold mb-4"
            style={{
              fontSize: 'clamp(28px, 4vw, 48px)',
              color: 'var(--text-primary)',
            }}
          >
            Current Learning Journey
          </h2>
          <p
            style={{
              fontSize: '18px',
              color: 'var(--text-secondary)',
            }}
          >
            What I'm actively building expertise in right now.
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {learnings.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="transition-all duration-400 hover:-translate-y-1.5"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--card-radius)',
                  padding: 'var(--card-padding)',
                  boxShadow: '0 4px 24px var(--shadow-color)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px var(--shadow-color)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent-soft)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px var(--shadow-color)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                }}
              >
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: '48px',
                    height: '48px',
                    backgroundColor: 'var(--accent-soft)',
                    borderRadius: '12px',
                  }}
                >
                  <Icon size={24} style={{ color: 'var(--accent)' }} />
                </div>

                <h3
                  className="font-semibold mt-4"
                  style={{
                    fontSize: '20px',
                    color: 'var(--text-primary)',
                  }}
                >
                  {item.title}
                </h3>

                <p
                  className="mt-2"
                  style={{
                    fontSize: '15px',
                    lineHeight: 1.6,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
