import { NovedadCard } from './NovedadCard';
import type { Novedad } from '../../types/novedades';

interface NovedadesGridProps {
  novedades: Novedad[];
  showFeatured?: boolean;
}

export const NovedadesGrid = ({ novedades, showFeatured = true }: NovedadesGridProps) => {
  if (novedades.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🏀</div>
        <h3 className="text-xl font-semibold text-secondary-700 mb-2">
          No hay novedades disponibles
        </h3>
        <p className="text-gray-500">
          Pronto publicaremos nuevas noticias y eventos
        </p>
      </div>
    );
  }

  // Si hay más de 3 novedades y showFeatured, mostrar la primera como destacada
  const destacada = showFeatured && novedades.length > 3 ? novedades[0] : null;
  const resto = destacada ? novedades.slice(1) : novedades;

  return (
    <div className="space-y-8">
      {/* Novedad destacada principal */}
      {destacada && (
        <div className="mb-10">
          <NovedadCard novedad={destacada} variant="featured" />
        </div>
      )}

      {/* Grid de novedades */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {resto.map((novedad) => (
          <NovedadCard key={novedad.id} novedad={novedad} />
        ))}
      </div>
    </div>
  );
};
