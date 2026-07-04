import { useInventoryDispatch } from "../context/InventoryContext";

export default function AddProduct() {
  const dispatchToInventory = useInventoryDispatch();

  const onAddProduct = (e) => {
    e.preventDefault();

    const newProduct = {
      productName: e.target.productName.value,
      imageUrl: e.target.imageUrl.value,
      price: parseFloat(e.target.price.value),
      tags: e.target.tags.value
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      stock: parseInt(e.target.stock.value, 10),
    };

    dispatchToInventory({
      type: "NEW_PRODUCT",
      ...newProduct,
    });

    e.target.reset();
    alert("Product added successfully!");
  };

  return (
    <div className="mx-auto max-w-3xl rounded-3xl bg-white/90 px-6 py-8 shadow-2xl ring-1 ring-slate-200 backdrop-blur-sm sm:px-10">
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">
          New item
        </p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
          Add a Product to Inventory
        </h1>
        <p className="mt-2 text-slate-600">
          Use the form below to add product details and keep your store catalog up to date.
        </p>
      </div>

      <form onSubmit={onAddProduct} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Product Name</span>
            <input
              id="productName"
              type="text"
              className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
              placeholder="Enter product name"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">Price</span>
            <input
              id="price"
              type="number"
              step="0.01"
              className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
              placeholder="Enter price"
              required
            />
          </label>
        </div>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Image URL</span>
          <input
            id="imageUrl"
            type="text"
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
            placeholder="Enter image URL"
            required
          />
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Stock</span>
            <input
              id="stock"
              type="number"
              min="0"
              className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
              placeholder="Enter stock"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">Tags</span>
            <input
              id="tags"
              type="text"
              className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
              placeholder="e.g. electronics, gadgets"
              required
            />
          </label>
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 py-3 text-base font-semibold text-slate-950 shadow-lg shadow-emerald-200 transition hover:from-emerald-600 hover:to-cyan-600"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
