import { BrowserRouter, Routes, Route } from "react-router";
import MyListings from "./pages/MyListings";

function App() {
  return (
    <BrowserRouter>
      <div>
        <h1 id="project-name">Marketly</h1>
        <p>Buy and sell with a single account.</p>
        <Routes>
          {/* My listings page (use case 2) */}
          <Route path="/my-listings" element={<MyListings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;