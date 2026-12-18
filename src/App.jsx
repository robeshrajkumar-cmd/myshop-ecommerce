
import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Register from "./Register";
import Login from "./Login";
import Home from "./Home";
import Products from "./Products";
import About from "./About";
import ProductDetails from "./ProductDetails";
import Card from "./Card";
import Contact from "./Contact";

function ProtectedRoute({ children }) {
  var isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn === "true") {
    return children;
  } else {
    return <Navigate to="/login" />;
  }
}

function App() {

  const [cart, setCart] = useState([]);

  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route
        path="/products"
        element={
          <ProtectedRoute>
            <Products />
          </ProtectedRoute>
        }
      />

      <Route path="/about" element={<About />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/contact" element={<Contact />} />

      <Route
        path="/products/:id"
        element={
          <ProtectedRoute>
            <ProductDetails cart={cart} setCart={setCart} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/card"
        element={
          <ProtectedRoute>
            <Card cart={cart} setCart={setCart} />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;

