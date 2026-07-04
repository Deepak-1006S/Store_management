import { useState } from "react";
import { useInventory } from "../../context/InventoryContext";
import Product from "./Product";

const Inventory = () => {
  const inventory = useInventory();
  const [alertValue, setAlertValue] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [showOnlyDepleted, setShowOnlyDepleted] = useState(false);

  const lowerCaseSearchQuery = searchQuery.toLowerCase();
  const filteredInventory = inventory.filter((product) => {
    const matchesSearchQuery = product.productName.toLowerCase().includes(lowerCaseSearchQuery);
    const isDepleted = product.stock < alertValue;
    return showOnlyDepleted ? matchesSearchQuery && isDepleted : matchesSearchQuery;
  });

  return (
    <section className="space-y-6">
      <div className="rounded-[32px] border border-slate-200 bg-white/90 p-6 shadow-xl shadow-slate-200/50 backdrop-blur-sm sm:p-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-500">
              Inventory Overview
            </p>
            <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">Inventory</h1>
            <p className="mt-2 max-w-2xl text-slate-600">
              Track stock levels, find low inventory, and update product quantities with a clearer view.
            </p>
          </div>

          <div className="mt-6 grid w-full gap-4 sm:mt-0 sm:max-w-sm">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Search inventory</span>
              <input
                type="text"
                placeholder="Search inventory..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-200"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Alert Value</span>
                <input
                  id="alert-value"
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-200"
                  value={alertValue}
                  type="number"
                  min="0"
                  onChange={(e) => setAlertValue(Number(e.target.value))}
                />
              </label>
              <label className="flex items-center justify-between rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 shadow-sm">
                <span>Show depleted only</span>
                <input
                  className="h-5 w-5 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                  id="show-only-depleted"
                  type="checkbox"
                  checked={showOnlyDepleted}
                  onChange={() => setShowOnlyDepleted(!showOnlyDepleted)}
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {filteredInventory.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredInventory.map((product) => (
            <Product key={product.productName} product={product} alertValue={alertValue} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/80 p-10 text-center text-slate-600 shadow-sm">
          No inventory items found. Adjust the search term or add new products to begin.
        </div>
      )}
    </section>
  );
};

export default Inventory;
