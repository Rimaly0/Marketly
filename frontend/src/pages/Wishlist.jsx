import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import "./Wishlist.css";

const API = "http://localhost:3000/api/wishlist";

function Wishlist() {
  // The login page stores the token here
  const token = localStorage.getItem("token");

  const [saved, setSaved] = useState([]); // my saved products
  const [allProducts, setAllProducts] = useState([]); // products I can save
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Runs once when the page opens: loads my wishlist and the product list
  useEffect(() => {
    if (!token) return;

    const loadData = async () => {
      try {
        const headers = { Authorization: "Bearer " + token };

        const wishlistRes = await fetch(API, { headers });
        const wishlistData = await wishlistRes.json();

        const productsRes = await fetch(API + "/products", { headers });
        const productsData = await productsRes.json();

        if (wishlistRes.ok && productsRes.ok) {
          setSaved(wishlistData.products);
          setAllProducts(productsData);
        } else {
          setMessage("Could not load the page data");
        }
      } catch (err) {
        setMessage("Server not reachable");
      }
      setLoading(false);
    };

    loadData();
  }, [token]);

  // True if this product is already in my wishlist
  const isSaved = (productId) => {
    return saved.some((product) => product._id === productId);
  };

  // Saves one product, then shows the updated list returned by the API
  const handleSave = async (productId) => {
    try {
      const res = await fetch(API + "/" + productId, {
        method: "POST",
        headers: { Authorization: "Bearer " + token },
      });
      const data = await res.json();
      if (res.ok) {
        setSaved(data.products);
        setMessage("");
      } else {
        setMessage(data.message || "Could not save item");
      }
    } catch (err) {
      setMessage("Server not reachable");
    }
  };

  // Removes one product, then shows the updated list returned by the API
  const handleRemove = async (productId) => {
    try {
      const res = await fetch(API + "/" + productId, {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token },
      });
      const data = await res.json();
      if (res.ok) {
        setSaved(data.products);
        setMessage("");
      } else {
        setMessage(data.message || "Could not remove item");
      }
    } catch (err) {
      setMessage("Server not reachable");
    }
  };

  // Not logged in: send the user to the login page
  if (!token) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="wishlist-page">
      <h2 className="wishlist-title">Saved items</h2>

      {message && <p className="wishlist-error">{message}</p>}
      {loading && <p>Loading...</p>}
      {!loading && saved.length === 0 && (
        <p className="wishlist-empty">You have no saved items yet.</p>
      )}

      <div className="wishlist-grid">
        {saved.map((product) => (
          <div key={product._id} className="wishlist-card">
            <h3>{product.title}</h3>
            <p className="wishlist-price">{product.price} EGP</p>
            <p className="wishlist-category">{product.category}</p>
            <button
              className="wishlist-btn wishlist-btn-remove"
              onClick={() => handleRemove(product._id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <h2 className="wishlist-title">Products you can save</h2>
      {!loading && allProducts.length === 0 && (
        <p className="wishlist-empty">No products available yet.</p>
      )}

      <div className="wishlist-grid">
        {allProducts.map((product) => (
          <div key={product._id} className="wishlist-card">
            <h3>{product.title}</h3>
            <p className="wishlist-price">{product.price} EGP</p>
            <p className="wishlist-category">{product.category}</p>
            {isSaved(product._id) ? (
              <button className="wishlist-btn" disabled>
                Saved
              </button>
            ) : (
              <button
                className="wishlist-btn"
                onClick={() => handleSave(product._id)}
              >
                Save
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;