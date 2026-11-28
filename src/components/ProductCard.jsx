import { Heart } from "lucide-react";
import { useProductStore } from "../store/useProductStore";

export function ProductCard({ product }) {
  const favoriteIds = useProductStore((state) => state.favoriteIds);
  const toggleFavorite = useProductStore((state) => state.toggleFavorite);

  const isFavorite = favoriteIds.includes(product.id);
  return (
    <div className="group bg-white shadow-sm hover:shadow-lg border border-gray-200 rounded-xl overflow-hidden transition-all hover:-translate-y-1 duration-300">
      <div className="relative bg-gray-50 aspect-square overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="p-4 w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />

        <button
          onClick={() => toggleFavorite(product.id)}
          className={`top-3 cursor-pointer right-3 absolute flex justify-center items-center ${isFavorite ? "bg-red-50" : "bg-white hover:bg-red-50"} shadow-sm rounded-full w-9 h-9 transition-colors`}
        >
          <span className="text-gray-500 hover:text-red-500 text-xl">
            <Heart
              size={20}
              className={`transition-colors ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-500 hover:text-red-500"}`}
            />
          </span>
        </button>
      </div>

      <div className="p-4">
        <h3 className="min-h-12 font-semibold text-gray-800 text-sm line-clamp-2">
          {product.title}
        </h3>

        <div className="flex justify-between items-center mt-3">
          <p className="font-bold text-gray-900 text-lg">
            ${product.price.toFixed(2)}
          </p>

          <span className="text-gray-400 text-xs">Product #{product.id}</span>
        </div>
      </div>
    </div>
  );
}
