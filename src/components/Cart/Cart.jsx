import CartItem from "./CartItem";
import { useCart } from "../../context/CartContext";
import { useCartDispatch } from "../../context/CartContext";
import { useInventoryDispatch } from "../../context/InventoryContext";
import { useSalesDispatch } from "../../context/SalesContext";

export default function Cart() {
  const inventoryDispatch = useInventoryDispatch();
  const cartItemsFromContext = useCart();
  const cartDispatch = useCartDispatch();
  const saleDispatch = useSalesDispatch();

  const count = cartItemsFromContext.reduce((sum, item) => sum + item.quantity, 0);
  const cartValue = cartItemsFromContext.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    cartItemsFromContext.forEach((cartItem) => {
      inventoryDispatch({
        type: "STOCK_SOLD",
        productName: cartItem.productName,
        stock: cartItem.quantity,
      });
    });
    saleDispatch({
      type: "NEW_SALE",
      saleValue: cartValue,
      products: cartItemsFromContext,
    });
    cartDispatch({
      type: "EMPTY_CART",
    });
    alert("Checkout successful! Inventory has been updated.");
  };

  return (
    <section className="space-y-6">
      <div className="rounded-[32px] border border-slate-200 bg-white/90 p-6 shadow-xl shadow-slate-200/50 backdrop-blur-sm sm:p-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-500">Shopping Cart</p>
            <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">Your Cart</h1>
          </div>
          <div className="mt-4 shrink-0 rounded-3xl bg-slate-50 px-5 py-4 text-slate-900 shadow-sm sm:mt-0">
            <p className="text-sm text-slate-500">Items in cart</p>
            <p className="mt-2 text-3xl font-semibold">{count}</p>
          </div>
        </div>
      </div>

      {count === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/80 p-12 text-center text-slate-600 shadow-sm">
          <p className="text-xl font-medium">Your cart is empty.</p>
          <p className="mt-2">Browse products and add items to get started.</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 rounded-[32px] border border-slate-200 bg-white/90 p-6 shadow-xl shadow-slate-200/40 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-slate-600">Total cart value</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">₹{cartValue.toFixed(2)}</p>
            </div>
            <div className="flex flex-wrap gap-3 justify-end">
              <button
                onClick={handleCheckout}
                className="rounded-3xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow hover:bg-emerald-600 transition"
              >
                Checkout Cart
              </button>
              <button
                onClick={() => cartDispatch({ type: "EMPTY_CART" })}
                className="rounded-3xl border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
              >
                Clear Cart
              </button>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            {cartItemsFromContext.map((product) => (
              <CartItem key={product.productName} product={product} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
