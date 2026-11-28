import { FavoriteCount } from "../components/FavoriteCount";
import { ProductFilter } from "../components/ProductFilter";
import { ProductList } from "../components/ProductList";
import { ProductSummary } from "../components/ProductSummary";
import { SearchInput } from "../components/SearchInput";

export function Products() {
  return (
    <div className="space-y-6">
      <div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-4">
        <SearchInput />
        <ProductFilter />
      </div>

      <FavoriteCount />

      <ProductSummary />

      <ProductList />
    </div>
  );
}
