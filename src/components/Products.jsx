import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { useEffect, useState } from "react";

function Products1() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("jsonProducts")) || [];
    setProducts(storedProducts);
  }, []);

  const handleAddToCart = (p) => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
      const cartData = JSON.parse(localStorage.getItem("cart")) || [];
      cartData.push(p);
      localStorage.setItem("cart", JSON.stringify(cartData));
      navigate("/cart");
    } else {
      alert("Please login first!");
      navigate("/login");
    }
  };

  return (
    <>
      <Header />

      <main className="products-section">
        <div className="products-header">
          <h2 className="products-heading">Our Premium Products</h2>
          <p className="products-subtext">Browse and add items to your cart</p>
        </div>

        <div className="products-grid">
          {products.map((p) => (
            <div className="product-card" key={p.id}>
              <div className="product-image-wrapper">
                <img src={p.thumbnail} alt={p.title} className="product-image" />
              </div>
              <div className="product-details">
                <h3 className="product-title">{p.title}</h3>
                <p className="product-category">Category: {p.category}</p>
                <p className="product-price">Price: ${p.price}</p>
                <div className="product-actions">
                  <button 
                    className="btn-add-to-cart" 
                    onClick={() => handleAddToCart(p)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Products1;