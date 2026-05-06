import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal<T extends HTMLElement>(
  options?: {
    y?: number;
    x?: number;
    duration?: number;
    delay?: number;
    stagger?: number;
    scale?: number;
    clipPath?: boolean;
    start?: string;
    ease?: string;
    children?: string;
  }
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      y = 60,
      x = 0,
      duration = 0.8,
      delay = 0,
      stagger = 0,
      scale = 1,
      clipPath = false,
      start = 'top 85%',
      ease = 'power3.out',
      children,
    } = options || {};

    const targets = children ? el.querySelectorAll(children) : el;
    if (!targets || (targets instanceof NodeList && targets.length === 0)) return;

    const fromVars: gsap.TweenVars = {
      opacity: 0,
      y,
      x,
      scale: scale !== 1 ? scale : undefined,
      clipPath: clipPath ? 'inset(100% 0 0 0)' : undefined,
    };

    const toVars: gsap.TweenVars = {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      clipPath: clipPath ? 'inset(0 0 0 0)' : undefined,
      duration,
      delay,
      ease,
      stagger: stagger > 0 ? stagger : undefined,
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: 'play none none none',
      },
    };

    const tween = gsap.fromTo(targets, fromVars, toVars);

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
    };
  }, []);

  return ref;
}
