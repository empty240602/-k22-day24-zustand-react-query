import { useProductStore } from "../store/useProductStore";

export function ProductFilter() {
  const filter = useProductStore((state) => state.filter);
  const setFilter = useProductStore((state) => state.setFilter);

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setFilter("all")}
        className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
          filter === "all"
            ? "bg-gray-900 text-white"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("favorites")}
        className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
          filter === "favorites"
            ? "bg-gray-900 text-white"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
      >
        Favorites
      </button>
    </div>
  );
}
