import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/products";
import { useProductStore } from "../store/useProductStore";
import { ProductCard } from "./ProductCard";

export function ProductList() {
  const { isPending, isError, error, data } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const searchText = useProductStore((state) => state.searchText);
  const filter = useProductStore((state) => state.filter);
  const favoriteIds = useProductStore((state) => state.favoriteIds);

  if (isPending) return <p>Loading...</p>;

  if (isError) return <p>{error.message}</p>;

  const filteredProducts = data.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesFavorite =
      filter === "all" || favoriteIds.includes(product.id);

    return matchesSearch && matchesFavorite;
  });

  if (filteredProducts.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center bg-white px-6 py-12 border border-gray-300 border-dashed rounded-xl text-center">
        <h3 className="font-semibold text-gray-800 text-lg">
          No Products Found
        </h3>

        <p className="mt-2 text-gray-500 text-sm">
          We couldn't find any products matching your search. Try a different
          keyword or change your filter.
        </p>
      </div>
    );
  }

  return (
    <div className="gap-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-6">
      {filteredProducts.map((product) => (
        <ProductCard product={product} key={product.id} />
      ))}
    </div>
  );
}
