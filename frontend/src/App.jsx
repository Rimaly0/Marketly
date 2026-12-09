// BrowserRouter turns on page routing; Routes and Route pick which page to show
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Wishlist from "./pages/Wishlist";
import MyListings from "./pages/MyListings";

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
      </Routes>
    </BrowserRouter>
  );
}

export default App;