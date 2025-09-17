import { Loader2 } from 'lucide-react';

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  text?: string;
  fullScreen?: boolean;
  className?: string;
}

export const Loading = ({ 
  size = 'md', 
  text, 
  fullScreen = false, 
  className = '' 
}: LoadingProps) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  };

  const LoadingSpinner = () => (
    <div className={`flex flex-col items-center justify-center space-y-3 ${className}`}>
      <Loader2 className={`${sizeClasses[size]} animate-spin text-primary-500`} />
      {text && (
        <p className={`${textSizeClasses[size]} text-secondary-600 font-medium`}>
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
        <LoadingSpinner />
      </div>
    );
  }

  return <LoadingSpinner />;
};

// Componente de loading para páginas
export const PageLoading = ({ text = 'Cargando...' }: { text?: string }) => (
  <div className="flex items-center justify-center min-h-[400px]">
    <Loading size="lg" text={text} />
  </div>
);

// Componente de loading para secciones
export const SectionLoading = ({ text }: { text?: string }) => (
  <div className="flex items-center justify-center py-12">
    <Loading size="md" text={text} />
  </div>
);

// Componente de loading inline
export const InlineLoading = ({ text }: { text?: string }) => (
  <div className="flex items-center space-x-2">
    <Loading size="sm" />
    {text && <span className="text-sm text-secondary-600">{text}</span>}
  </div>
);