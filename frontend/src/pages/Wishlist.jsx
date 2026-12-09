import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";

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

  const cardStyle = {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "1rem",
    flex: "1 1 200px",
    maxWidth: "280px",
  };

  return (
    <div style={{ padding: "1rem", maxWidth: "900px", margin: "0 auto" }}>
      <h2>Saved items</h2>

      {message && <p style={{ color: "red" }}>{message}</p>}
      {loading && <p>Loading...</p>}
      {!loading && saved.length === 0 && <p>You have no saved items yet.</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {saved.map((product) => (
          <div key={product._id} style={cardStyle}>
            <h3>{product.title}</h3>
            <p>{product.price} EGP</p>
            <p>{product.category}</p>
            <button onClick={() => handleRemove(product._id)}>Remove</button>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: "2rem" }}>Products you can save</h2>
      {!loading && allProducts.length === 0 && <p>No products available yet.</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {allProducts.map((product) => (
          <div key={product._id} style={cardStyle}>
            <h3>{product.title}</h3>
            <p>{product.price} EGP</p>
            <p>{product.category}</p>
            {isSaved(product._id) ? (
              <button disabled>Saved</button>
            ) : (
              <button onClick={() => handleSave(product._id)}>Save</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;