import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FileCode,
  FileType,
  Atom,
  Smartphone,
  Server,
  Database,
  GitBranch,
  PenTool,
  Image,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Skill {
  name: string;
  icon: React.ElementType;
  proficiency: number;
  label: string;
}

const skills: Skill[] = [
  { name: 'JavaScript', icon: FileCode, proficiency: 85, label: 'Advanced' },
  { name: 'TypeScript', icon: FileType, proficiency: 80, label: 'Advanced' },
  { name: 'React', icon: Atom, proficiency: 85, label: 'Advanced' },
  { name: 'React Native', icon: Smartphone, proficiency: 70, label: 'Intermediate' },
  { name: 'Laravel', icon: Server, proficiency: 75, label: 'Intermediate' },
  { name: 'MySQL', icon: Database, proficiency: 70, label: 'Intermediate' },
  { name: 'Git & GitHub', icon: GitBranch, proficiency: 80, label: 'beginner' },
  { name: 'Figma', icon: PenTool, proficiency: 75, label: 'Intermediate' },
  { name: 'Photoshop', icon: Image, proficiency: 70, label: 'Intermediate' },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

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
      { opacity: 0, y: 60, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Animate progress bars after cards appear
    const bars = cardsRef.current.querySelectorAll('.skill-bar-fill');
    bars.forEach((bar) => {
      const target = bar.getAttribute('data-width') || '0%';
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power2.out',
          delay: 0.3,
          scrollTrigger: {
            trigger: bar,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
      (bar as HTMLElement).style.width = target;
    });
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative"
      style={{ padding: 'var(--section-padding)' }}
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, var(--accent-soft) 0%, transparent 70%)',
          opacity: 0.5,
        }}
      />

      <div
        className="relative mx-auto"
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
            MY SKILLS
          </p>
          <h2
            className="font-semibold mb-4"
            style={{
              fontSize: 'clamp(28px, 4vw, 48px)',
              color: 'var(--text-primary)',
            }}
          >
            Tools & Technologies
          </h2>
          <p
            style={{
              fontSize: '18px',
              color: 'var(--text-secondary)',
            }}
          >
            Technologies I've worked with to bring ideas to life.
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid gap-6"
          style={{
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          }}
        >
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="group transition-all duration-400 hover:-translate-y-1.5"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--card-radius)',
                  padding: 'var(--card-padding)',
                  boxShadow: '0 4px 24px var(--shadow-color)',
                  transition: 'transform 0.4s ease, box-shadow 0.4s ease, border-color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px var(--shadow-color)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-strong)';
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
                    fontSize: '18px',
                    color: 'var(--text-primary)',
                  }}
                >
                  {skill.name}
                </h3>

                {/* Progress bar */}
                <div
                  className="mt-3 overflow-hidden"
                  style={{
                    width: '100%',
                    height: '6px',
                    backgroundColor: 'var(--bg-tertiary)',
                    borderRadius: '50px',
                  }}
                >
                  <div
                    className="skill-bar-fill h-full origin-left"
                    data-width={`${skill.proficiency}%`}
                    style={{
                      backgroundColor: 'var(--accent)',
                      borderRadius: '50px',
                      width: `${skill.proficiency}%`,
                      transform: 'scaleX(0)',
                    }}
                  />
                </div>

                <p
                  className="font-medium mt-1 text-right"
                  style={{
                    fontSize: '12px',
                    color: 'var(--text-tertiary)',
                  }}
                >
                  {skill.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
