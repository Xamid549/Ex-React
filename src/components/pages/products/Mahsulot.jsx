import './product.css';
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Mahsulot() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-detail container">
      <img src={product.thumbnail} alt={product.title} />
      <h2>{product.title}</h2>
      
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <p>Category: {product.category}</p>
      <Link to="/products" className="btn">Back</Link>
    </div>
  );
}

export default Mahsulot;
