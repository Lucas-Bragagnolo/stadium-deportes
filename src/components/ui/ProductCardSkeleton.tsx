interface ProductCardSkeletonProps {
  className?: string;
}

export const ProductCardSkeleton = ({ className = '' }: ProductCardSkeletonProps) => (
  <div className={`bg-white overflow-hidden animate-pulse ${className}`}>
    <div className="aspect-square bg-secondary-200"></div>
    <div className="p-4">
      <div className="h-4 bg-secondary-200 mb-2"></div>
      <div className="h-4 bg-secondary-200 w-3/4 mb-3"></div>
      <div className="h-6 bg-secondary-200 w-1/2 mb-3"></div>
      <div className="flex items-center justify-between">
        <div className="h-3 bg-secondary-200 w-1/3"></div>
        <div className="h-3 bg-secondary-200 w-1/4"></div>
      </div>
    </div>
  </div>
);