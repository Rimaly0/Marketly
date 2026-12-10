import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Backend address
const API = "http://localhost:3000/api";

function Browse() {
  // The list of products shown on the page
  const [products, setProducts] = useState([]);
  // The filter boxes
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  // A message shown after adding to the cart
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Ask the backend for products, using the filters
  async function loadProducts() {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (category) params.append("category", category);
    if (minPrice) params.append("minPrice", minPrice);
    if (maxPrice) params.append("maxPrice", maxPrice);

    const res = await fetch(`${API}/products?${params.toString()}`);
    const data = await res.json();
    setProducts(data);
  }

  // Load all products once when the page opens
  useEffect(() => {
    loadProducts();
  }, []);

  // When the user clicks Search
  function handleSearch(e) {
    e.preventDefault();
    loadProducts();
  }

  // Add one product to the cart
  async function addToCart(productId) {
    const token = localStorage.getItem("token");

    // Not logged in: go to the login page
    if (!token) {
      navigate("/login");
      return;
    }

    const res = await fetch(`${API}/cart`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ productId, quantity: 1 }),
    });
    const data = await res.json();

    if (res.ok) {
      setMessage("Added to cart!");
    } else {
      setMessage(data.message);
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Browse products</h1>

      {/* Search and filters */}
      <form onSubmit={handleSearch} style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        <input placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
        <input placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
        <input type="number" placeholder="Min price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
        <input type="number" placeholder="Max price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
        <button type="submit">Search</button>
      </form>

      {message && <p>{message}</p>}

      {/* Product cards */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "16px" }}>
        {products.map((product) => (
          <div key={product._id} style={{ border: "1px solid #ccc", padding: "12px", width: "220px" }}>
            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <p>Price: {product.price} EGP</p>
            <p>Category: {product.category}</p>
            <p>In stock: {product.stock}</p>
            <p>Seller: {product.seller ? product.seller.name : "Unknown"}</p>
            <button onClick={() => addToCart(product._id)}>Add to cart</button>
          </div>
        ))}
      </div>

      {products.length === 0 && <p>No products found.</p>}
    </div>
  );
}

export default Browse;