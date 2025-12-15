import type { NovedadTipo } from '../../types/novedades';
import { NOVEDAD_TIPO_CONFIG } from '../../types/novedades';

interface NovedadesFiltrosProps {
  tipoActivo: NovedadTipo | 'todos';
  onTipoChange: (tipo: NovedadTipo | 'todos') => void;
}

const TIPOS_FILTRO: (NovedadTipo | 'todos')[] = ['todos', 'evento', 'noticia', 'logro', 'proyecto', 'promocion'];

export const NovedadesFiltros = ({ tipoActivo, onTipoChange }: NovedadesFiltrosProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-2 md:gap-3">
      {TIPOS_FILTRO.map((tipo) => {
        const isActive = tipoActivo === tipo;
        const config = tipo !== 'todos' ? NOVEDAD_TIPO_CONFIG[tipo] : null;
        
        return (
          <button
            key={tipo}
            onClick={() => onTipoChange(tipo)}
            className={`
              px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300
              flex items-center gap-2
              ${isActive 
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 scale-105' 
                : 'bg-white text-secondary-700 hover:bg-secondary-100 border border-secondary-200'
              }
            `}
          >
            {config && <span>{config.icon}</span>}
            {tipo === 'todos' ? '🔥 Todos' : config?.label}
          </button>
        );
      })}
    </div>
  );
};
