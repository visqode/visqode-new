import { useEffect, useCallback, useRef } from 'react';

export const useSmoothScroll = () => {
  const isScrollingRef = useRef(false);
  const targetScrollRef = useRef(0);
  const currentScrollRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);

  const lerp = (start: number, end: number, factor: number) => {
    return start + (end - start) * factor;
  };

  const smoothScrollAnimation = useCallback(() => {
    const diff = targetScrollRef.current - currentScrollRef.current;
    
    if (Math.abs(diff) < 0.5) {
      currentScrollRef.current = targetScrollRef.current;
      window.scrollTo(0, currentScrollRef.current);
      isScrollingRef.current = false;
      return;
    }

    // Smooth interpolation with easing factor (0.08 = very smooth, 0.15 = more responsive)
    currentScrollRef.current = lerp(currentScrollRef.current, targetScrollRef.current, 0.1);
    window.scrollTo(0, currentScrollRef.current);
    
    rafIdRef.current = requestAnimationFrame(smoothScrollAnimation);
  }, []);

  useEffect(() => {
    currentScrollRef.current = window.scrollY;
    targetScrollRef.current = window.scrollY;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetScrollRef.current = Math.max(0, Math.min(maxScroll, targetScrollRef.current + e.deltaY * 0.5));
      
      if (!isScrollingRef.current) {
        isScrollingRef.current = true;
        smoothScrollAnimation();
      }
    };

    const handleScroll = () => {
      if (!isScrollingRef.current) {
        currentScrollRef.current = window.scrollY;
        targetScrollRef.current = window.scrollY;
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [smoothScrollAnimation]);

  const scrollToTop = useCallback(() => {
    targetScrollRef.current = 0;
    if (!isScrollingRef.current) {
      isScrollingRef.current = true;
      smoothScrollAnimation();
    }
  }, [smoothScrollAnimation]);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80; // Account for fixed header
      targetScrollRef.current = offsetTop;
      if (!isScrollingRef.current) {
        isScrollingRef.current = true;
        smoothScrollAnimation();
      }
    }
  }, [smoothScrollAnimation]);

  return { scrollToTop, scrollToSection };
};
