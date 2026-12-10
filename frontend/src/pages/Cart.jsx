import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:3000/api";

function Cart() {
  // The cart: a list of items and a total
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // The login token saved by the login page
  const token = localStorage.getItem("token");

  // Headers sent with every cart request
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  // Save the cart that the backend sends back
  function showCart(data) {
    setItems(data.items);
    setTotal(data.total);
  }

  // Load my cart when the page opens
  async function loadCart() {
    const res = await fetch(`${API}/cart`, { headers });
    const data = await res.json();
    if (res.ok) {
      showCart(data);
    }
  }

  useEffect(() => {
    // Not logged in: go to the login page
    if (!token) {
      navigate("/login");
      return;
    }
    loadCart();
  }, []);

  // Change the quantity of one item
  async function changeQuantity(productId, quantity) {
    const res = await fetch(`${API}/cart/${productId}`, {
      method: "PUT",
      headers,
      body: JSON.stringify({ quantity }),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage("");
      showCart(data);
    } else {
      setMessage(data.message);
    }
  }

  // Remove one item
  async function removeItem(productId) {
    const res = await fetch(`${API}/cart/${productId}`, {
      method: "DELETE",
      headers,
    });
    const data = await res.json();
    if (res.ok) {
      showCart(data);
    }
  }

  // Place the order
  async function placeOrder() {
    const res = await fetch(`${API}/checkout`, {
      method: "POST",
      headers,
    });
    const data = await res.json();

    if (res.ok) {
      // Go to the confirmation page and pass the new orders
      navigate("/order-confirmation", { state: { orders: data } });
    } else {
      setMessage(data.message);
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>My cart</h1>

      {message && <p>{message}</p>}

      {items.length === 0 && <p>Your cart is empty.</p>}

      {items.map((item) => (
        <div key={item.product._id} style={{ border: "1px solid #ccc", padding: "12px", marginBottom: "8px" }}>
          <h3>{item.product.title}</h3>
          <p>Price: {item.product.price} EGP</p>
          <p>
            Quantity:{" "}
            <button
              disabled={item.quantity <= 1}
              onClick={() => changeQuantity(item.product._id, item.quantity - 1)}
            >
              -
            </button>{" "}
            {item.quantity}{" "}
            <button onClick={() => changeQuantity(item.product._id, item.quantity + 1)}>+</button>
          </p>
          <p>Subtotal: {item.product.price * item.quantity} EGP</p>
          <button onClick={() => removeItem(item.product._id)}>Remove</button>
        </div>
      ))}

      {items.length > 0 && (
        <div>
          <h2>Total: {total} EGP</h2>
          <button onClick={placeOrder}>Place order</button>
        </div>
      )}
    </div>
  );
}

export default Cart;