import { useRef } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

interface PageTransitionProps {
  children: ReactNode;
}

export const PageTransition = ({ children }: PageTransitionProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useGSAP(() => {
    if (!containerRef.current) return;

    // Animación de entrada de la página
    const tl = gsap.timeline();
    
    // Fade in desde abajo
    tl.fromTo(containerRef.current, 
      { 
        opacity: 0,
        y: 50,
        scale: 0.98
      }, 
      { 
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: 'power2.out'
      }
    );

    // Animación de elementos hijos con stagger
    tl.fromTo('.page-animate-item', 
      { 
        opacity: 0,
        y: 30
      }, 
      { 
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.1,
        ease: 'power2.out'
      }, 
      '-=0.4'
    );

  }, { scope: containerRef, dependencies: [location.pathname] });

  return (
    <div ref={containerRef} className="min-h-screen">
      {children}
    </div>
  );
};