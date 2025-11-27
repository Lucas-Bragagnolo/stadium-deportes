
import { AnimatedSection } from '../components/ui/AnimatedSection';


export const Novedades = () => {


  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
              Novedades
            </h1>
            <p className="text-xl text-center max-w-3xl mx-auto opacity-90">
              Mantente al día con las últimas noticias, productos y proyectos de Stadium Deportes
            </p>
          </AnimatedSection>
        </div>
      </div>

    </div>
  );
};
