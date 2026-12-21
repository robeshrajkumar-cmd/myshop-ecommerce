
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

// Product Images
import Laptop from "./assets/laptop.png";
import Watch from "./assets/watch.avif";
import Mobile from "./assets/mobile.avif";
import Headphones from "./assets/headphones.png";
import Keyboard from "./assets/keyboard.jpg";
import Mouse from "./assets/mouse.jpg";
import Speaker from "./assets/speaker.jpg";
import Tablet from "./assets/tablet.webp";
import Camera from "./assets/camera.jpg";

import Shirt from "./assets/shirt.jpg";
import Jeans from "./assets/jeans.jpg";
import Shoes from "./assets/shoes.jpg";
import Handbag from "./assets/handbag.jpg";
import FashionWatch from "./assets/fashionwatch.jpg";
import Sunglasses from "./assets/sunglasses.jpg";

import Rice from "./assets/rice.jpg";
import Oil from "./assets/oil.jpg";
import Sugar from "./assets/sugar.jpg";
import Flour from "./assets/flour.jpg";
import Fruits from "./assets/fruits.jpg";
import Vegetables from "./assets/vegetables.jpg";

import Sofa from "./assets/sofa.jpg";
import Chair from "./assets/chair.jpg";
import Table from "./assets/table.jpg";
import Bed from "./assets/bed.jpg";
import Wardrobe from "./assets/wardrobe.jpg";
import Bookshelf from "./assets/bookshelf.jpg";

// Image Mapping
const imageMap = {
  "laptop.png": Laptop,
  "watch.avif": Watch,
  "mobile.avif": Mobile,
  "headphones.png": Headphones,
  "keyboard.jpg": Keyboard,
  "mouse.jpg": Mouse,
  "speaker.jpg": Speaker,
  "tablet.webp": Tablet,
  "camera.jpg": Camera,

  "shirt.jpg": Shirt,
  "jeans.jpg": Jeans,
  "shoes.jpg": Shoes,
  "handbag.jpg": Handbag,
  "fashionwatch.jpg": FashionWatch,
  "sunglasses.jpg": Sunglasses,

  "rice.jpg": Rice,
  "oil.jpg": Oil,
  "sugar.jpg": Sugar,
  "flour.jpg": Flour,
  "fruits.jpg": Fruits,
  "vegetables.jpg": Vegetables,

  "sofa.jpg": Sofa,
  "chair.jpg": Chair,
  "table.jpg": Table,
  "bed.jpg": Bed,
  "wardrobe.jpg": Wardrobe,
  "bookshelf.jpg": Bookshelf
};

function Card() {

  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState([]);
  const [message, setMessage] = useState("");

  var userEmail = localStorage.getItem("userEmail");

  // Get Logged-in User Cart Products
  useEffect(function () {

    if (!userEmail) {
      navigate("/login");
      return;
    }

    axios.get("https://bigbazaar-backend.onrender.com/cart/get", {
      params: {
        userEmail: userEmail
      }
    })

      .then(function (response) {
        setCart(response.data);
      })

      .catch(function (error) {
        console.log(error);
      });

  }, []);

  // Select Product
  function selectProduct(id) {

    if (selected.includes(id)) {

      setSelected(selected.filter(function (item) {
        return item !== id;
      }));

    } else {

      setSelected([...selected, id]);

    }

    setMessage("");
  }

  // Select All
  function selectAll() {

    if (selected.length === cart.length) {

      setSelected([]);

    } else {

      setSelected(cart.map(function (item) {
        return item._id;
      }));

    }

    setMessage("");
  }

  // Change Quantity
  function changeQuantity(id, amount) {

    const product = cart.find(function (item) {
      return item._id === id;
    });

    const newQuantity = Math.max(
      1,
      (product.quantity || 1) + amount
    );

    axios.put(
      "https://bigbazaar-backend.onrender.com/cart/update/" + id,
      {
        quantity: newQuantity,
        userEmail: userEmail
      }
    )

      .then(function () {

        const updatedCart = cart.map(function (item) {

          if (item._id === id) {

            return {
              ...item,
              quantity: newQuantity
            };

          }

          return item;

        });

        setCart(updatedCart);
        setMessage("");

      })

      .catch(function (error) {
        console.log(error);
      });

  }

  // Remove Product
  function removeProduct(id) {

    axios.delete(
      "https://bigbazaar-backend.onrender.com/cart/delete/" + id,
      {
        params: {
          userEmail: userEmail
        }
      }
    )

      .then(function () {

        setCart(cart.filter(function (item) {
          return item._id !== id;
        }));

        setSelected(selected.filter(function (item) {
          return item !== id;
        }));

        setMessage("Product Removed Successfully!");

      })

      .catch(function (error) {
        console.log(error);
      });

  }

  // Selected Products
  const selectedProducts = cart.filter(function (item) {
    return selected.includes(item._id);
  });

  // Total Amount
  const total = selectedProducts.reduce(function (sum, item) {
    return sum + item.price * (item.quantity || 1);
  }, 0);

  // Buy Selected
  function buySelected() {

    if (selectedProducts.length === 0) {
      setMessage("Please select at least one product.");
      return;
    }

    let order = {

      products: selectedProducts,
      totalAmount: total,

      totalQuantity: selectedProducts.reduce(function (sum, item) {
        return sum + (item.quantity || 1);
      }, 0),

      orderDate: new Date().toISOString(),
      status: "Placed",
      userEmail: userEmail

    };

    // Save Order in MongoDB
    axios.post(
      "https://bigbazaar-backend.onrender.com/orders/add",
      order
    )

      .then(function () {

        let deleteRequests = [];

        selectedProducts.forEach(function (item) {

          deleteRequests.push(

            axios.delete(
              "https://bigbazaar-backend.onrender.com/cart/delete/" + item._id,
              {
                params: {
                  userEmail: userEmail
                }
              }
            )

          );

        });

        Promise.all(deleteRequests)

          .then(function () {

            setCart(cart.filter(function (item) {
              return !selected.includes(item._id);
            }));

            setSelected([]);

            setMessage(
              "Order placed successfully! Total: ₹" + total
            );

          })

          .catch(function () {
            setMessage("Order placed, but cart update failed.");
          });

      })

      .catch(function () {
        setMessage("Order placement failed. Please try again.");
      });

  }

  return (

    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f1f3f6",
        fontFamily: "Arial, sans-serif",
      }}
    >

      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark py-3">

        <div className="container">

          <Link
            to="/"
            className="navbar-brand fw-bold fs-3"
          >
            🛍️ Big<span className="text-warning">Bazaar</span>
          </Link>

          <Link
            to="/products"
            className="btn btn-warning fw-semibold"
          >
            Continue Shopping
          </Link>

        </div>

      </nav>

      {/* Cart */}
      <div className="container py-4">

        <h2 className="fw-bold mb-4">
          My Shopping Cart
        </h2>

        {message && (

          <div className="alert alert-info">
            {message}
          </div>

        )}

        {cart.length === 0 ? (

          <div className="card border-0 p-5 text-center">

            <h4>Your cart is empty!</h4>

            <p className="text-secondary">
              Add products to start shopping.
            </p>

            <Link
              to="/products"
              className="btn btn-warning mx-auto"
            >
              Shop Now
            </Link>

          </div>

        ) : (

          <div className="row g-4">

            {/* Product List */}
            <div className="col-lg-8">

              <div className="card border-0 p-3">

                <div className="d-flex align-items-center gap-2 mb-3">

                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={
                      cart.length > 0 &&
                      selected.length === cart.length
                    }
                    onChange={selectAll}
                    style={{
                      width: "18px",
                      height: "18px",
                    }}
                  />

                  <span className="fw-semibold">
                    Select All ({cart.length} products)
                  </span>

                </div>

                <hr />

                {cart.map(function (item) {

                  return (

                    <div key={item._id}>

                      <div className="row align-items-center g-3 py-3">

                        {/* Checkbox */}
                        <div className="col-1">

                          <input
                            type="checkbox"
                            className="form-check-input"
                            checked={selected.includes(item._id)}
                            onChange={function () {
                              selectProduct(item._id);
                            }}
                            style={{
                              width: "18px",
                              height: "18px",
                            }}
                          />

                        </div>

                        {/* Image */}
                        <div className="col-3 col-md-2">

                          <img
                            src={imageMap[item.image]}
                            alt={item.name}
                            style={{
                              width: "100%",
                              height: "100px",
                              objectFit: "contain",
                            }}
                          />

                        </div>

                        {/* Details */}
                        <div className="col-8 col-md-5">

                          <h6 className="fw-bold mb-2">
                            {item.name}
                          </h6>

                          <h5 className="text-success fw-bold">
                            ₹{item.price}
                          </h5>

                          <div className="d-flex align-items-center gap-2 mt-2">

                            <button
                              className="btn btn-outline-secondary btn-sm"
                              onClick={function () {
                                changeQuantity(item._id, -1);
                              }}
                              disabled={(item.quantity || 1) <= 1}
                            >
                              −
                            </button>

                            <span className="fw-semibold">
                              {item.quantity || 1}
                            </span>

                            <button
                              className="btn btn-outline-secondary btn-sm"
                              onClick={function () {
                                changeQuantity(item._id, 1);
                              }}
                            >
                              +
                            </button>

                          </div>

                          <button
                            className="btn btn-link text-danger p-0 mt-2"
                            onClick={function () {
                              removeProduct(item._id);
                            }}
                          >
                            Remove
                          </button>

                        </div>

                        {/* Item Total */}
                        <div className="col-12 col-md-3 text-md-end">

                          <span className="text-secondary small">
                            Item total
                          </span>

                          <h6 className="fw-bold">
                            ₹{item.price * (item.quantity || 1)}
                          </h6>

                          <button
                            className="btn btn-warning btn-sm fw-semibold"
                            onClick={function () {

                              setSelected([item._id]);

                              setMessage(
                                "Click Buy Selected to order this product."
                              );

                            }}
                          >
                            Order This
                          </button>

                        </div>

                      </div>

                      <hr />

                    </div>

                  );

                })}

              </div>

            </div>

            {/* Order Summary */}
            <div className="col-lg-4">

              <div
                className="card border-0 p-4"
                style={{
                  position: "sticky",
                  top: "20px",
                  borderRadius: "10px",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
                }}
              >

                <h5 className="fw-bold mb-3">
                  Order Summary
                </h5>

                <div className="d-flex justify-content-between mb-2">

                  <span className="text-secondary">
                    Selected products
                  </span>

                  <span className="fw-semibold">
                    {selectedProducts.length}
                  </span>

                </div>

                <div className="d-flex justify-content-between mb-3">

                  <span className="text-secondary">
                    Total quantity
                  </span>

                  <span className="fw-semibold">
                    {selectedProducts.reduce(function (sum, item) {
                      return sum + (item.quantity || 1);
                    }, 0)}
                  </span>

                </div>

                <hr />

                <div className="d-flex justify-content-between mb-4">

                  <span className="fw-bold">
                    Total Amount
                  </span>

                  <h4 className="fw-bold text-success">
                    ₹{total}
                  </h4>

                </div>

                <button
                  className="btn btn-warning w-100 fw-bold py-2"
                  onClick={buySelected}
                >
                  Buy Selected ({selectedProducts.length})
                </button>

                <p className="text-secondary small mt-3 mb-0">
                  Select one or more products to place your order.
                </p>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}

export default Card;

