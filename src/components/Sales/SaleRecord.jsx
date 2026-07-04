const SaleRecord = ({ sale, saleId }) => {
  return (
    <article className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 transition hover:-translate-y-1">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Sale #{saleId + 1}</h2>
          <p className="mt-2 text-sm text-slate-500">{new Date(sale.datetime).toLocaleString()}</p>
        </div>
        <div className="rounded-3xl bg-cyan-50 px-4 py-3 text-sm font-semibold text-cyan-700">
          Total: ₹{sale.saleValue.toFixed(2)}
        </div>
      </div>

      <div className="mt-4 text-slate-700">
        <p className="font-semibold">Products Sold</p>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          {sale.products.map((product) => (
            <li key={product.productName} className="rounded-2xl bg-slate-50 px-4 py-3">
              <div className="flex items-center justify-between gap-4">
                <span>{product.productName}</span>
                <span className="font-semibold">x{product.quantity}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                ₹{(product.price * product.quantity).toFixed(2)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default SaleRecord;
