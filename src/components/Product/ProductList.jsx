import Product from "./Product";

export default function ProductList({ products }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <Product key={product.productName} product={product} />
      ))}
    </div>
  );
}
