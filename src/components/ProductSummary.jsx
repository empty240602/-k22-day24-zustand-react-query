import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/products";

export function ProductSummary() {
  const { data } = useQuery({ queryKey: ["products"], queryFn: fetchProducts });

  if (!data) return null;

  if (data.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center bg-white px-6 py-10 border border-gray-300 border-dashed rounded-xl text-center">
        <p className="font-semibold text-gray-800 text-lg">No Products Found</p>
        <p className="mt-2 text-gray-500 text-sm">
          There are currently no products to display.
        </p>
      </div>
    );
  }

  const totalPrice = data?.reduce((acc, curr) => acc + curr.price, 0);
  const length = data.length;

  const averagePrice = totalPrice / length;

  return (
    <div className="gap-4 grid grid-cols-2">
      <div className="bg-white shadow p-4 rounded-xl">
        <p className="text-gray-500 text-sm">Total Products</p>
        <p className="font-bold text-2xl">{length}</p>
      </div>

      <div className="bg-white shadow p-4 rounded-xl">
        <p className="text-gray-500 text-sm">Average Price</p>
        <p className="font-bold text-2xl">${averagePrice.toFixed(2)}</p>
      </div>
    </div>
  );
}
