import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./product.css";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=12")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  return (
    <div className="products container">
      <h2>All Products</h2>
      <div className="product-list">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.thumbnail} alt={item.title} />
            <h3>{item.title}</h3>
            <p>${item.price}</p>
            <Link to={`/product/${item.id}`} className="btn">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
