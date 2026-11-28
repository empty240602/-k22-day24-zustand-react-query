import { useProductStore } from "../store/useProductStore";

export function SearchInput() {
  const searchText = useProductStore((state) => state.searchText);
  const setSearchText = useProductStore((state) => state.setSearchText);

  return (
    <div className="w-full max-w-md">
      <input
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="Search products..."
        className="bg-white shadow-sm px-4 py-3 border border-gray-200 focus:border-gray-400 rounded-xl outline-none focus:ring-2 focus:ring-gray-100 w-full text-gray-800 placeholder:text-gray-400 text-sm transition-all"
      />
    </div>
  );
}
