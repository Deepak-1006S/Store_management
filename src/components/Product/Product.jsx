import { useCartDispatch } from "../../context/CartContext";
import { useCart } from "../../context/CartContext";

export default function Product({ product }) {
  const cartItems = useCart();
  const dispatchToCart = useCartDispatch();
  const inCart = cartItems.some((item) => item.productName === product.productName);

  const onCartToggle = () => {
    dispatchToCart({
      type: inCart ? "removed" : "added",
      ...product,
    });
  };

  return (
    <article className="group flex w-full max-w-xs flex-col overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="relative h-72 overflow-hidden bg-slate-100">
        <img
          src={product.imageUrl}
          alt={product.productName}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">{product.productName}</h2>
          <p className="mt-2 text-sm text-slate-600">{product.tags?.join(" · ")}</p>
        </div>
        <div className="flex items-center justify-between gap-3 text-slate-900">
          <span className="text-2xl font-bold">₹{product.price.toFixed(2)}</span>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
            {product.stock} in stock
          </span>
        </div>
        <button
          onClick={onCartToggle}
          className={`w-full rounded-3xl py-3 text-sm font-semibold transition duration-200 ${
            inCart
              ? "bg-rose-500 text-white hover:bg-rose-600"
              : "bg-emerald-500 text-slate-950 hover:bg-emerald-600"
          }`}
        >
          {inCart ? "Remove from Cart" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
