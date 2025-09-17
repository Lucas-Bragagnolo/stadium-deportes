interface ProductSortProps {
  sortBy: string;
  onSortChange: (sort: string) => void;
}

export const ProductSort = ({ sortBy, onSortChange }: ProductSortProps) => {
  const sortOptions = [
    { value: 'relevance', label: 'Más relevantes' },
    { value: 'price_asc', label: 'Menor precio' },
    { value: 'price_desc', label: 'Mayor precio' },
  ];

  return (
    <div className="flex items-center gap-2">
      <label className="text-sm font-medium text-secondary-700">
        Ordenar por:
      </label>
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};