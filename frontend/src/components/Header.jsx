// Link makes navigation links; useNavigate changes page from code;
// useLocation tells us the current page
import { Link, useNavigate, useLocation } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  // Calling useLocation makes the header re-render on every page change,
  // so it picks up the new name right after login or register
  useLocation();

  // Read what Login/Register saved in the browser
  const token = localStorage.getItem("token");
  const userName = localStorage.getItem("userName");

  // Logout: remove the saved data and go to the login page
  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    navigate("/login");
  }

  return (
    <header style={{ display: "flex", gap: "16px", padding: "12px" }}>
      <Link to="/">Marketly</Link>
      {/* Browse (use case 3): anyone can look at products */}
      <Link to="/browse">Browse</Link>
      {/* If there is a token the user is logged in, so show their name and Logout */}
      {token ? (
        <>
          {/* Cart (use case 3) */}
          <Link to="/cart">Cart</Link>
          {/* My listings (use case 2) */}
          <Link to="/my-listings">My listings</Link>
          {/* Orders (use case 4) */}
          <Link to="/orders">Orders</Link>
          {/* Wishlist (use case 6) */}
          <Link to="/wishlist">Saved items</Link>
          <span>Hello, {userName}</span>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        // Otherwise show the Login and Register links
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </header>
  );
}

export default Header;