import { useState } from "react";
import ProductList from "./ProductList";
import { useInventory } from "../../context/InventoryContext";

export default function ProductCatalog() {
  const inventory = useInventory();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = inventory.filter(
    (item) =>
      item.stock > 0 &&
      item.productName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="space-y-6">
      <div className="rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-xl shadow-slate-200/50 sm:p-8">
        <div className="sm:flex sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">
              Featured items
            </p>
            <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Product Catalog
            </h1>
            <p className="mt-3 max-w-2xl text-slate-600">
              Browse all available products, search by name, and add the items you want to your cart.
            </p>
          </div>
          <div className="mt-5 w-full max-w-md sm:mt-0">
            <label className="block text-sm font-medium text-slate-700">
              Search products
            </label>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
            />
          </div>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <ProductList products={filteredProducts} />
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-10 text-center text-slate-600 shadow-sm">
          No products found. Try a different search term or add a new product.
        </div>
      )}
    </section>
  );
}
