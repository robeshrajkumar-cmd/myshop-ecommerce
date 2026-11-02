
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import Home from "./Home";
import Products from "./Products";
import About from "./About";
import ProductDetails from "./ProductDetails";
import Card from "./Card";
import Contact from "./Contact";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/products" element={<Products />} />

      <Route path="/about" element={<About />} />

      <Route path="/login" element={<Login />} />
      
      <Route path="/register" element={<Register />} />

      <Route path="/contact" element={<Contact />} />

      <Route
        path="/products/:id"
        element={
          <ProductDetails cart={cart} setCart={setCart} />
        }
      />

      <Route
        path="/card"
        element={<Card cart={cart} setCart={setCart} />}
      />
    </Routes>
  );
}

export default App;

