// BrowserRouter turns on page routing; Routes and Route pick which page to show
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Wishlist from "./pages/Wishlist";
import MyListings from "./pages/MyListings";
import Browse from "./pages/Browse";
import Cart from "./pages/Cart";
import OrderConfirmation from "./pages/OrderConfirmation";
// Orders page (use case 4)
import Orders from "./pages/Orders";

function App() {
  return (
    <BrowserRouter>
      {/* The header shows on every page */}
      <Header />
      <Routes>
        {/* "/" shows Home, "/login" shows Login, "/register" shows Register */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* Wishlist (use case 6) */}
        <Route path="/wishlist" element={<Wishlist />} />
        {/* My listings (use case 2) */}
        <Route path="/my-listings" element={<MyListings />} />
        {/* Browse, cart and checkout (use case 3) */}
        <Route path="/browse" element={<Browse />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        {/* Manage incoming orders (use case 4) */}
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;