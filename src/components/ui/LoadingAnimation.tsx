import { useRef } from 'react';
import type { ReactNode } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

interface LoadingAnimationProps {
  loading: boolean;
  children: ReactNode;
  className?: string;
}

export const LoadingAnimation = ({ loading, children, className = '' }: LoadingAnimationProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    if (loading) {
      // Animación de entrada del loading
      gsap.to(containerRef.current, {
        opacity: 0.6,
        scale: 0.98,
        duration: 0.3,
        ease: 'power2.inOut'
      });
    } else {
      // Animación de salida del loading
      gsap.to(containerRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: 'back.out(1.7)'
      });
    }
  }, [loading]);

  return (
    <div ref={containerRef} className={`transition-all duration-300 ${className}`}>
      {children}
      {loading && (
        <div className="absolute inset-0 bg-white bg-opacity-80 flex items-center justify-center z-10">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-primary-500 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-3 h-3 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      )}
    </div>
  );
};