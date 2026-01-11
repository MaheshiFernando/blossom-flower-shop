import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import Bouquets from "../pages/Bouquets";
import Events from "../pages/Events";
import Reviews from "../pages/Reviews";
import Favorites from "../pages/Favorites";
import CustomOrder from "../pages/CustomOrder";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import Login from "../pages/Login";
import Signup from "../pages/Signup";

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="bouquets" element={<Bouquets />} />
          <Route path="events" element={<Events />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="custom-order" element={<CustomOrder />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
        </Route>
      </Routes>
    </Router>
  );
}