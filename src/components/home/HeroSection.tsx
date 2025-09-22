import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Award, Truck } from 'lucide-react';
import { Button } from '../ui/Button';

export const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary-500 to-primary-700 text-white overflow-hidden">
      {/* Patrón de fondo decorativo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl"></div>
        <div className="absolute bottom-20 left-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl"></div>
      </div>

      <div className="relative container mx-auto px-4 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contenido principal */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6 leading-tight">
              Tu Pasión por el
              <span className="block text-yellow-300">Básquet</span>
              Empieza Aquí
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
              Equipamiento de calidad profesional, instalaciones expertas y 
              el servicio que los verdaderos jugadores merecen.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/productos">
                <Button 
                  size="lg" 
                  className="bg-white text-primary-600 hover:bg-gray-100 shadow-xl transform hover:scale-105 transition-all duration-200"
                  rightIcon={<ShoppingBag size={20} />}
                  fullWidth
                >
                  Ver Productos
                </Button>
              </Link>
              
              <Link to="/equipamiento-profesional">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-white text-white hover:bg-white hover:text-primary-600 shadow-xl transform hover:scale-105 transition-all duration-200"
                  rightIcon={<ArrowRight size={20} />}
                  fullWidth
                >
                  Solicitar Cotización
                </Button>
              </Link>
            </div>

            {/* Características destacadas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-white border-opacity-20">
              <div className="flex items-center justify-center lg:justify-start space-x-3">
                <div className="bg-white bg-opacity-20 p-2 rounded-lg">
                  <Truck size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">Envío Gratis</h3>
                  <p className="text-sm opacity-80">En compras +$50k</p>
                </div>
              </div>
              
              <div className="flex items-center justify-center lg:justify-start space-x-3">
                <div className="bg-white bg-opacity-20 p-2 rounded-lg">
                  <Award size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">Calidad Premium</h3>
                  <p className="text-sm opacity-80">Marcas reconocidas</p>
                </div>
              </div>
              
              <div className="flex items-center justify-center lg:justify-start space-x-3">
                <div className="bg-white bg-opacity-20 p-2 rounded-lg">
                  <ShoppingBag size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">Instalación</h3>
                  <p className="text-sm opacity-80">Servicio profesional</p>
                </div>
              </div>
            </div>
          </div>

          {/* Imagen/Video hero */}
          <div className="relative">
            <div className="relative z-10 bg-white rounded-2xl p-1 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="bg-gray-900 rounded-xl aspect-video flex items-center justify-center overflow-hidden">
                {/* Placeholder para imagen/video */}
                <div className="text-center text-white p-8">
                  <div className="w-24 h-24 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl">🏀</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Stadium deportes</h3>
                  <p className="opacity-80">Equipamiento Profesional</p>
                </div>
              </div>
            </div>
            
            {/* Elementos decorativos */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full opacity-80 animate-bounce"></div>
            <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-orange-400 rounded-full opacity-60 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};