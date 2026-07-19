export const FoodCardSkeleton = () => (
  <div className="card overflow-hidden">
    <div className="skeleton h-44 w-full rounded-none" />
    <div className="p-4 space-y-3">
      <div className="skeleton h-4 w-3/4" />
      <div className="skeleton h-3 w-full" />
      <div className="skeleton h-3 w-2/3" />
      <div className="flex justify-between items-center pt-2">
        <div className="skeleton h-5 w-16" />
        <div className="skeleton h-8 w-8 rounded-full" />
      </div>
    </div>
  </div>
);

export const Spinner = ({ size = "w-8 h-8" }) => (
  <div className={`${size} border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin`} />
);

export const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <Spinner size="w-12 h-12" />
  </div>
);

export default FoodCardSkeleton;
