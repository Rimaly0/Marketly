import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:3000/api";

function Orders() {
  // Orders for my products (I am the seller) and my own orders (I am the buyer)
  const [sellerOrders, setSellerOrders] = useState([]);
  const [myOrders, setMyOrders] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // The login token saved by the login page
  const token = localStorage.getItem("token");

  // Headers sent with every request
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  // Load both lists from the backend
  async function loadOrders() {
    const sellerRes = await fetch(`${API}/orders/seller`, { headers });
    const sellerData = await sellerRes.json();
    if (sellerRes.ok) {
      setSellerOrders(sellerData);
    }

    const myRes = await fetch(`${API}/orders/mine`, { headers });
    const myData = await myRes.json();
    if (myRes.ok) {
      setMyOrders(myData);
    }
  }

  useEffect(() => {
    // Not logged in: go to the login page
    if (!token) {
      navigate("/login");
      return;
    }
    loadOrders();
  }, []);

  // Seller sets an order to shipped or delivered
  async function changeStatus(orderId, status) {
    const res = await fetch(`${API}/orders/${orderId}/status`, {
      method: "PUT",
      headers,
      body: JSON.stringify({ status }),
    });
    const data = await res.json();

    if (res.ok) {
      setMessage("");
      loadOrders(); // reload so the page shows the new status
    } else {
      setMessage(data.message);
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Orders</h1>

      {message && <p>{message}</p>}

      {/* Part 1: orders for my products */}
      <h2>Incoming orders (my products)</h2>
      {sellerOrders.length === 0 && <p>No incoming orders.</p>}
      {sellerOrders.map((order) => (
        <div key={order._id} style={{ border: "1px solid #ccc", padding: "12px", marginBottom: "8px" }}>
          <p>Order number: {order._id}</p>
          <p>Buyer: {order.buyer ? order.buyer.name : "Unknown"}</p>
          {order.items.map((item, index) => (
            <p key={index}>
              {item.title} x {item.quantity} ({item.price} EGP each)
            </p>
          ))}
          <p>Total: {order.total} EGP</p>
          <p>Status: {order.status}</p>
          {order.status === "pending" && (
            <button onClick={() => changeStatus(order._id, "shipped")}>Mark as shipped</button>
          )}
          {order.status === "shipped" && (
            <button onClick={() => changeStatus(order._id, "delivered")}>Mark as delivered</button>
          )}
        </div>
      ))}

      {/* Part 2: orders I bought */}
      <h2>My orders (track)</h2>
      {myOrders.length === 0 && <p>You have no orders.</p>}
      {myOrders.map((order) => (
        <div key={order._id} style={{ border: "1px solid #ccc", padding: "12px", marginBottom: "8px" }}>
          <p>Order number: {order._id}</p>
          <p>Seller: {order.seller ? order.seller.name : "Unknown"}</p>
          {order.items.map((item, index) => (
            <p key={index}>
              {item.title} x {item.quantity} ({item.price} EGP each)
            </p>
          ))}
          <p>Total: {order.total} EGP</p>
          <p>Status: {order.status}</p>
        </div>
      ))}
    </div>
  );
}

export default Orders;