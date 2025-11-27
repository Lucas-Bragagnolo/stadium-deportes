import { useRef } from 'react';
import type { ReactNode } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

interface AnimatedSectionProps {
  children: ReactNode;
  animation?: 'fade-up' | 'fade-in' | 'slide-left' | 'scale';
  delay?: number;
  className?: string;
}

export const AnimatedSection = ({ 
  children, 
  animation = 'fade-up', 
  delay = 0,
  className = ''
}: AnimatedSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const element = sectionRef.current;
    
    switch (animation) {
      case 'fade-up':
        gsap.fromTo(element, 
          { opacity: 0, y: 50 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.8, 
            delay,
            ease: 'power2.out' 
          }
        );
        break;
        
      case 'fade-in':
        gsap.fromTo(element,
          { opacity: 0 },
          { 
            opacity: 1, 
            duration: 0.8, 
            delay,
            ease: 'power2.out' 
          }
        );
        break;
        
      case 'slide-left':
        gsap.fromTo(element,
          { opacity: 0, x: 100 },
          { 
            opacity: 1, 
            x: 0, 
            duration: 0.8, 
            delay,
            ease: 'power2.out' 
          }
        );
        break;
        
      case 'scale':
        gsap.fromTo(element,
          { opacity: 0, scale: 0.8 },
          { 
            opacity: 1, 
            scale: 1, 
            duration: 0.8, 
            delay,
            ease: 'back.out(1.7)' 
          }
        );
        break;
    }
  }, { scope: sectionRef });

  return (
    <div ref={sectionRef} className={className}>
      {children}
    </div>
  );
};