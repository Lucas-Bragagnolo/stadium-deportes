import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { ToastContainer } from '../ui/Toast';
import { FloatingButtons } from '../ui/FloatingButtons';

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

export const Layout = ({ children, className = '' }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className={`flex-1 ${className}`}>
        {children}
      </main>
      
      <Footer />
      
      {/* Sistema de notificaciones */}
      <ToastContainer />
      
      {/* Botones flotantes: WhatsApp y Scroll to Top */}
      <FloatingButtons 
        whatsappNumber="5492325420041" 
        whatsappMessage="¡Hola! Me gustaría hacer una consulta sobre Stadium Deportes."
      />
    </div>
  );
};