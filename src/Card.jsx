import { useState } from "react";
import { Link } from "react-router-dom";

function Card({ cart, setCart }) {
  const [selected, setSelected] = useState([]);
  const [message, setMessage] = useState("");

  function selectProduct(id) {
    if (selected.includes(id)) {
      setSelected(selected.filter((item) => item !== id));
    } else {
      setSelected([...selected, id]);
    }

    setMessage("");
  }

  function selectAll() {
    if (selected.length === cart.length) {
      setSelected([]);
    } else {
      setSelected(cart.map((item) => item.id));
    }

    setMessage("");
  }

  function changeQuantity(id, amount) {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: Math.max(1, (item.quantity || 1) + amount),
        };
      }

      return item;
    });

    setCart(updatedCart);
    setMessage("");
  }

  function removeProduct(id) {
    setCart(cart.filter((item) => item.id !== id));
    setSelected(selected.filter((item) => item !== id));
    setMessage("");
  }

  const selectedProducts = cart.filter((item) =>
    selected.includes(item.id)
  );

  const total = selectedProducts.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  function buySelected() {
    if (selectedProducts.length === 0) {
      setMessage("Please select at least one product.");
      return;
    }

    setMessage(
      "Order placed successfully! Total: ₹" + total
    );

    setCart(
      cart.filter((item) => !selected.includes(item.id))
    );

    setSelected([]);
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
            My<span className="text-warning">Shop</span>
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
        <h2 className="fw-bold mb-4">My Shopping Cart</h2>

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

                {cart.map((item) => (
                  <div key={item.id}>
                    <div className="row align-items-center g-3 py-3">
                      {/* Checkbox */}
                      <div className="col-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={selected.includes(item.id)}
                          onChange={() => selectProduct(item.id)}
                          style={{
                            width: "18px",
                            height: "18px",
                          }}
                        />
                      </div>

                      {/* Image */}
                      <div className="col-3 col-md-2">
                        <img
                          src={item.image}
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
                            onClick={() =>
                              changeQuantity(item.id, -1)
                            }
                            disabled={(item.quantity || 1) <= 1}
                          >
                            −
                          </button>

                          <span className="fw-semibold">
                            {item.quantity || 1}
                          </span>

                          <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() =>
                              changeQuantity(item.id, 1)
                            }
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="btn btn-link text-danger p-0 mt-2"
                          onClick={() => removeProduct(item.id)}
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
                          onClick={() => {
                            setSelected([item.id]);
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
                ))}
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
                    {selectedProducts.reduce(
                      (sum, item) =>
                        sum + (item.quantity || 1),
                      0
                    )}
                  </span>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-4">
                  <span className="fw-bold">Total Amount</span>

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
                  Select one or more products to place your
                  order.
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


