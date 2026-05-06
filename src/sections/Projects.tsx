import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  number: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
}

const projects: Project[] = [
  {
    number: '01',
    title: 'Flutique Flute Mart',
    description:
      'A full-stack e-commerce platform for musical instruments. Built a responsive React frontend with TypeScript, integrated with a Laravel backend for product management, cart functionality, and order processing.',
    tags: ['React', 'TypeScript', 'Laravel', 'MySQL'],
    image: '/images/project-flutique.jpg',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    number: '02',
    title: 'Warehouse Reservation System',
    description:
      'A warehouse management and reservation platform with real-time availability tracking. Features include booking workflows, payment integration, and role-based user access for administrators and clients.',
    tags: ['React', 'Laravel', 'REST API', 'Payment Integration'],
    image: '/images/project-warehouse.jpg',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    number: '03',
    title: 'APU Shift Tracker',
    description:
      'A doctor scheduling and shift management system built with PHP and MySQL. Includes role-based authentication for admins, doctors, and patients with full CRUD operations for schedule management.',
    tags: ['PHP', 'MySQL', 'Bootstrap', 'jQuery'],
    image: '/images/project-apu.jpg',
    liveUrl: '#',
    githubUrl: '#',
  },
];

export default function Projects() {
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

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
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const image = card.querySelector('.project-image');
      const text = card.querySelector('.project-text');
      const tags = card.querySelectorAll('.project-tag');

      const imageX = i % 2 === 1 ? 40 : -40;

      if (image) {
        gsap.fromTo(
          image,
          { opacity: 0, x: imageX },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (text) {
        gsap.fromTo(
          text,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: 0.2,
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (tags.length > 0) {
        gsap.fromTo(
          tags,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power3.out',
            stagger: 0.05,
            delay: 0.4,
            scrollTrigger: {
              trigger: card,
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
      id="projects"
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
            PORTFOLIO
          </p>
          <h2
            className="font-semibold mb-4"
            style={{
              fontSize: 'clamp(28px, 4vw, 48px)',
              color: 'var(--text-primary)',
            }}
          >
            Featured Projects
          </h2>
          <p
            style={{
              fontSize: '18px',
              color: 'var(--text-secondary)',
            }}
          >
            A selection of projects that showcase my development journey.
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {projects.map((project, i) => {
            const isReversed = i % 2 === 1;
            return (
              <div
                key={project.number}
                ref={(el) => { cardsRef.current[i] = el; }}
                className={`grid grid-cols-1 md:grid-cols-2 overflow-hidden ${
                  isReversed ? 'md:direction-rtl' : ''
                }`}
                style={{
                  borderRadius: 'var(--card-radius)',
                  border: '1px solid var(--border)',
                  boxShadow: '0 4px 24px var(--shadow-color)',
                  minHeight: '420px',
                }}
              >
                {/* Image Zone */}
                <div
                  className={`project-image relative overflow-hidden ${
                    isReversed ? 'md:order-2' : 'md:order-1'
                  }`}
                  style={{ minHeight: '240px' }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-600 hover:scale-105"
                    style={{ minHeight: '240px' }}
                    loading="lazy"
                  />
                </div>

                {/* Text Zone */}
                <div
                  className={`project-text flex flex-col justify-center ${
                    isReversed ? 'md:order-1' : 'md:order-2'
                  }`}
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    padding: '48px',
                  }}
                >
                  <span
                    className="font-medium uppercase"
                    style={{
                      fontSize: '12px',
                      color: 'var(--accent)',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {project.number}
                  </span>

                  <h3
                    className="font-semibold mt-2"
                    style={{
                      fontSize: 'clamp(22px, 3vw, 32px)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="mt-3"
                    style={{
                      fontSize: '16px',
                      lineHeight: 1.6,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="project-tag font-medium font-mono"
                        style={{
                          fontSize: '12px',
                          color: 'var(--text-secondary)',
                          backgroundColor: 'var(--bg-tertiary)',
                          borderRadius: 'var(--tag-radius)',
                          padding: '6px 12px',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-6">
                    <a
                      href={project.liveUrl}
                      className="inline-flex items-center gap-2 text-sm font-medium rounded-full transition-all duration-300"
                      style={{
                        border: '1px solid var(--border)',
                        color: 'var(--text-primary)',
                        padding: '10px 20px',
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--accent-soft)';
                        (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                      }}
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      className="inline-flex items-center gap-2 text-sm font-medium rounded-full transition-all duration-300"
                      style={{
                        border: '1px solid var(--border)',
                        color: 'var(--text-primary)',
                        padding: '10px 20px',
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--accent-soft)';
                        (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                      }}
                    >
                      <Github size={14} />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
