import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    const els = contentRef.current.children;
    gsap.fromTo(
      els,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  useEffect(() => {
    if (!footerRef.current) return;
    const cta = footerRef.current.querySelector('.footer-cta');
    const socials = footerRef.current.querySelectorAll('.footer-social');
    const bottom = footerRef.current.querySelector('.footer-bottom');

    if (cta) {
      gsap.fromTo(
        cta,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cta,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    }

    if (socials.length > 0) {
      gsap.fromTo(
        socials,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: socials[0],
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    }

    if (bottom) {
      gsap.fromTo(
        bottom,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          delay: 0.4,
          scrollTrigger: {
            trigger: bottom,
            start: 'top 95%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      {/* Contact CTA Area */}
      <div
        ref={contentRef}
        className="mx-auto text-center"
        style={{
          maxWidth: '640px',
          padding: '120px var(--container-padding) 60px',
        }}
      >
        <p
          className="font-medium uppercase"
          style={{
            fontSize: '12px',
            color: 'var(--text-tertiary)',
            letterSpacing: '0.08em',
          }}
        >
          GET IN TOUCH
        </p>

        <h2
          className="font-semibold mt-4"
          style={{
            fontSize: 'clamp(32px, 5vw, 56px)',
            color: 'var(--text-primary)',
            lineHeight: 1.1,
          }}
        >
          Let's build something amazing together.
        </h2>

        <p
          className="mt-4"
          style={{
            fontSize: '18px',
            color: 'var(--text-secondary)',
            maxWidth: '520px',
            margin: '16px auto 0',
          }}
        >
          I'm currently open for React Native internship opportunities and exciting collaborations. Whether you're hiring or just want to connect — I'd love to hear from you.
        </p>

        <div className="flex flex-col items-center gap-4 mt-10">
          <a
            href="mailto:anjeelamhrzn04@gmail.com"
            className="inline-flex items-center gap-3 transition-colors duration-300"
            style={{ color: 'var(--text-primary)' }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
            }}
          >
            <Mail size={20} style={{ color: 'var(--accent)' }} />
            <span className="font-medium text-lg">anjeelamhrzn04@gmail.com</span>
          </a>

          <a
            href="tel:+9779863791622"
            className="inline-flex items-center gap-3 transition-colors duration-300"
            style={{ color: 'var(--text-primary)' }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
            }}
          >
            <Phone size={20} style={{ color: 'var(--accent)' }} />
            <span className="font-medium text-lg">+977-9863791622</span>
          </a>

          <div className="inline-flex items-center gap-3" style={{ color: 'var(--text-secondary)' }}>
            <MapPin size={20} style={{ color: 'var(--accent)' }} />
            <span className="text-base">Dhapagal, Lalitpur, Nepal</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <a
            href="https://github.com/AnjeelaMaharjan"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
            style={{
              width: '44px',
              height: '44px',
              backgroundColor: 'var(--bg-tertiary)',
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
              backgroundColor: 'var(--bg-tertiary)',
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
        </div>

        <a
          href="mailto:anjeelamhrzn04@gmail.com"
          className="inline-flex items-center gap-2 px-10 py-4 text-base font-medium rounded-full transition-all duration-300 hover:-translate-y-0.5 mt-8"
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
          <Send size={18} />
          Send an Email
        </a>
      </div>

      {/* Footer */}
      <div
        ref={footerRef}
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '80px var(--container-padding) 40px',
        }}
      >
        <div className="footer-cta text-center">
          <h3
            className="font-semibold"
            style={{
              fontSize: 'clamp(24px, 3vw, 36px)',
              color: 'var(--text-primary)',
            }}
          >
            Let's build something amazing together.
          </h3>
          <a
            href="mailto:anjeelamhrzn04@gmail.com"
            className="inline-block mt-3 font-medium transition-colors duration-300"
            style={{
              fontSize: '20px',
              color: 'var(--accent)',
            }}
          >
            anjeelamhrzn04@gmail.com
          </a>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <a
            href="https://github.com/AnjeelaMaharjan"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
            style={{
              width: '44px',
              height: '44px',
              backgroundColor: 'var(--bg-tertiary)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
              (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
              (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
            }}
          >
            <Github size={20} />
          </a>
          <a
            href="#"
            className="footer-social flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
            style={{
              width: '44px',
              height: '44px',
              backgroundColor: 'var(--bg-tertiary)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
              (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
              (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
            }}
          >
            <Linkedin size={20} />
          </a>
        </div>

        {/* Divider */}
        <div
          className="my-10"
          style={{
            height: '1px',
            backgroundColor: 'var(--border)',
          }}
        />

        {/* Bottom bar */}
        <div className="footer-bottom flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              Anjeela Maharjan
            </p>
            <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
              React Native Developer
            </p>
          </div>
          <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
            Designed & Built with React &bull; © 2026 All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
