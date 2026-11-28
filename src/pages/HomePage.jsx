import { Link } from "react-router";

export function HomePage() {
  return (
    <main className="flex flex-col justify-center items-center mx-auto px-4 max-w-7xl min-h-[70vh] text-center">
      <h1 className="font-bold text-gray-900 text-4xl tracking-tight">
        Welcome to ProductStore
      </h1>

      <p className="mt-4 max-w-md text-gray-500">
        Discover your favorite products and explore something new.
      </p>

      <Link
        to="/products"
        className="bg-gray-900 hover:bg-gray-700 mt-6 px-6 py-3 rounded-xl font-semibold text-white text-sm transition-colors"
      >
        Explore Products
      </Link>
    </main>
  );
}
