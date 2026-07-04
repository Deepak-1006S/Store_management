import { useSales } from "../../context/SalesContext";
import SaleRecord from "./SaleRecord";

const Sales = () => {
  const sales = useSales();

  return (
    <section className="space-y-6">
      <div className="rounded-[32px] border border-slate-200 bg-white/90 p-6 shadow-xl shadow-slate-200/50 backdrop-blur-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">
          Revenue history
        </p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">Sales Record</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Review completed orders and track total sales over time.
        </p>
      </div>

      {sales.length > 0 ? (
        <div className="grid gap-6">
          {sales.map((sale, index) => (
            <SaleRecord key={index} sale={sale} saleId={index} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/80 p-12 text-center text-slate-600 shadow-sm">
          <p className="text-xl font-medium">No sales recorded yet.</p>
          <p className="mt-2">Complete a checkout to see sales history appear here.</p>
        </div>
      )}
    </section>
  );
};

export default Sales;
