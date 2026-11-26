import product from "../product";

const Price = () => (
  <p className="product-price">
    <span className="currency">$</span>
    {product.price.toFixed(2)}
  </p>
);

export default Price;
