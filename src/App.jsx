import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import TopNav from "./components/TopNav";
import MainNav from "./components/MainNav";
import CategoryNav from "./components/CategoryNav";
import CartPopup from "./components/CartPopup";
import Footer from "./components/Footer";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminUsers from "./pages/admin/AdminUsers";

// Pages
import Marketplace from "./pages/Marketplace";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout"; 
import Payment from "./pages/Payment";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Verification from "./pages/Verification";
import NotFound from "./pages/NotFound";
import CartPage from "./pages/CartPage";
import Help from "./pages/Help";
import CustomerCare from "./pages/CustomerCare";
import TrackOrder from "./pages/TrackOrder";
import Sell from "./pages/Sell";
import CategoryPage from "./pages/CategoryPage";
import About from "./pages/About";
import Logout from "./pages/Logout";


// Context
import { CartProvider } from "./context/CartContext";

// Global Cart Popup

const App = () => (
  <CartProvider>
    <BrowserRouter>
      <TopNav />
      <MainNav />
      <CategoryNav />

      <main style={{ minHeight: "calc(100vh - 300px)" }}>
        <Routes>

          {/* Main Pages */}
          <Route path="/" element={<Marketplace />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/marketplace/:id" element={<ProductDetails />} />

          <Route path="/about" element={<About />} />

          {/* Category Page */}
          <Route path="/category/:name" element={<CategoryPage />} />

          {/* Checkout + Payment */}
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment" element={<Payment />} />

          {/* Cart */}
          <Route path="/cart" element={<CartPage />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/verify" element={<Verification />} />
          <Route path="/logout" element={<Logout />} />


          {/* TopNav routes */}
          <Route path="/sell" element={<Sell />} />
          <Route path="/help" element={<Help />} />
          <Route path="/track-order" element={<TrackOrder />} />
          <Route path="/customer-care" element={<CustomerCare />} />

          {/* Admin */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin/users" element={<AdminUsers />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* Global Cart Popup */}
        <CartPopup />
      </main>

      <Footer />
    </BrowserRouter>
  </CartProvider>
);

export default App;
