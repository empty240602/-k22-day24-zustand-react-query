import { useProductStore } from "../store/useProductStore";

export function FavoriteCount() {
  const favoriteCount = useProductStore((state) => state.favoriteIds.length);

  return (
    <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">
      <span className="font-medium text-gray-700 text-sm">Favorites</span>

      <span className="flex justify-center items-center bg-gray-900 rounded-full w-6 h-6 font-semibold text-white text-xs">
        {favoriteCount}
      </span>
    </div>
  );
}
