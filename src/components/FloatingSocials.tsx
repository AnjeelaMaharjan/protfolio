import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function FloatingSocials() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const icons = containerRef.current.children;

    // Gentle floating animation
    Array.from(icons).forEach((icon, i) => {
      gsap.to(icon, {
        y: '+=6',
        duration: 2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: i * 0.5,
      });
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3"
    >
      <a
        href="https://github.com/AnjeelaMaharjan"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
        style={{
          width: '44px',
          height: '44px',
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          color: 'var(--text-secondary)',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
          (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
          (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px var(--accent-soft)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
          (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
          (e.currentTarget as HTMLElement).style.boxShadow = 'none';
        }}
      >
        <Github size={20} />
      </a>
      <a
        href="#"
        className="flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
        style={{
          width: '44px',
          height: '44px',
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          color: 'var(--text-secondary)',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
          (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
          (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px var(--accent-soft)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
          (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
          (e.currentTarget as HTMLElement).style.boxShadow = 'none';
        }}
      >
        <Linkedin size={20} />
      </a>
      <a
        href="mailto:anjeelamhrzn04@gmail.com"
        className="flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
        style={{
          width: '44px',
          height: '44px',
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          color: 'var(--text-secondary)',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
          (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
          (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px var(--accent-soft)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
          (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
          (e.currentTarget as HTMLElement).style.boxShadow = 'none';
        }}
      >
        <Mail size={20} />
      </a>
    </div>
  );
}
