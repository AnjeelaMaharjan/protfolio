import { useEffect, useRef, useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface NavigationProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation({ isDark, toggleTheme }: NavigationProps) {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 1.8 }
      );
    }
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 opacity-0"
        style={{
          height: scrolled ? '64px' : '72px',
          transition: 'height 0.3s ease, box-shadow 0.3s ease',
          backdropFilter: isDark ? 'blur(40px) saturate(140%)' : 'blur(20px) saturate(120%)',
          WebkitBackdropFilter: isDark ? 'blur(40px) saturate(140%)' : 'blur(20px) saturate(120%)',
          backgroundColor: isDark ? 'rgba(17, 24, 39, 0.6)' : 'rgba(255, 255, 255, 0.65)',
          borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
          boxShadow: scrolled
            ? '0 8px 32px rgba(0,0,0,0.15)'
            : '0 0 0 rgba(0,0,0,0)',
        }}
      >
        <div
          className="flex items-center justify-between h-full"
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--container-padding)',
          }}
        >
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-1 no-underline"
            style={{ color: 'var(--text-primary)' }}
          >
            <span className="font-semibold text-xl">Anjeela</span>
            <span
              className="inline-block rounded-full"
              style={{
                width: '6px',
                height: '6px',
                backgroundColor: 'var(--accent)',
              }}
            />
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="relative text-sm font-medium group"
                style={{ color: 'var(--text-secondary)' }}
              >
                {link.label}
                <span
                  className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center rounded-full transition-transform duration-300 hover:scale-110"
              style={{
                width: '40px',
                height: '40px',
                color: 'var(--text-secondary)',
              }}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#contact');
              }}
              className="hidden md:inline-flex items-center px-6 py-2.5 text-sm font-medium rounded-full transition-all duration-300 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--accent)',
                color: '#fff',
              }}
            >
              Let's Talk
            </a>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex items-center justify-center"
              style={{ color: 'var(--text-primary)' }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 md:hidden"
          style={{ backgroundColor: 'var(--bg-primary)' }}
        >
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href);
              }}
              className="text-2xl font-semibold"
              style={{
                color: 'var(--text-primary)',
                animationDelay: `${i * 0.05}s`,
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
