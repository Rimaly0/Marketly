import { useLocation, Link } from "react-router-dom";

function OrderConfirmation() {
  // The orders were passed from the cart page
  const location = useLocation();
  const orders = location.state ? location.state.orders : null;

  // If someone opens this page directly, there is nothing to show
  if (!orders) {
    return (
      <div style={{ padding: "20px" }}>
        <p>No order to show.</p>
        <Link to="/browse">Go to Browse</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Order confirmed!</h1>
      <p>Thank you for your purchase. You have {orders.length} order(s), one per seller.</p>

      {orders.map((order) => (
        <div key={order._id} style={{ border: "1px solid #ccc", padding: "12px", marginBottom: "8px" }}>
          <p>Order number: {order._id}</p>
          <p>Status: {order.status}</p>
          {order.items.map((item, index) => (
            <p key={index}>
              {item.title} x {item.quantity} ({item.price} EGP each)
            </p>
          ))}
          <p>Total: {order.total} EGP</p>
        </div>
      ))}

      <Link to="/browse">Keep shopping</Link>
    </div>
  );
}

export default OrderConfirmation;