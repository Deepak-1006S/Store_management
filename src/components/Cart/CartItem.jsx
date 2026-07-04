import { useCartDispatch } from "../../context/CartContext";
import { useInventory } from "../../context/InventoryContext";

export default function CartItem({ product }) {
  const dispatchToCart = useCartDispatch();
  const inventory = useInventory();
  const productInInventory = inventory.find((item) => item.productName === product.productName);
  const stockAvailable = productInInventory ? productInInventory.stock : 0;

  return (
    <article className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 transition hover:-translate-y-1">
      <div className="flex items-center gap-5">
        <div className="h-28 w-28 overflow-hidden rounded-3xl bg-slate-100">
          <img
            src={product.imageUrl}
            alt={product.productName}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-slate-900">{product.productName}</h2>
          <p className="mt-2 text-sm text-slate-600">Price: ₹ {product.price.toFixed(2)}</p>
          <p className="mt-1 text-sm text-slate-600">Stock available: {stockAvailable}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
          {product.quantity > 1 ? (
            <button
              onClick={() => dispatchToCart({ type: "DEC_QTY", ...product })}
              className="rounded-full bg-rose-500 px-3 py-1 text-white transition hover:bg-rose-600"
            >
              -
            </button>
          ) : (
            <button disabled className="rounded-full bg-slate-300 px-3 py-1 text-white">
              -
            </button>
          )}
          <span>{product.quantity}</span>
          {product.quantity < stockAvailable ? (
            <button
              onClick={() => dispatchToCart({ type: "INC_QTY", ...product })}
              className="rounded-full bg-emerald-500 px-3 py-1 text-white transition hover:bg-emerald-600"
            >
              +
            </button>
          ) : (
            <button disabled className="rounded-full bg-slate-300 px-3 py-1 text-white">
              +
            </button>
          )}
        </div>

        <button
          onClick={() => dispatchToCart({ type: "removed", ...product })}
          className="rounded-3xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
        >
          Remove
        </button>
      </div>
    </article>
  );
}
