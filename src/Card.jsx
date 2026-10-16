

import { useState } from "react";

function Card({ cart, setCart }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [success, setSuccess] = useState(false);

  let total = 0;

  if (success) {
    return (
      <div className="container mt-5 text-center">
        <h2 className="text-success">
          Order Placed Successfully!
        </h2>

        <h5>Thank you, {name}!</h5>

        <button
          className="btn btn-primary"
          onClick={() => {
            setSelectedProduct(null);
            setSuccess(false);
            setName("");
            setMobile("");
            setAddress("");
          }}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  if (selectedProduct !== null) {
    return (
      <div className="container mt-4">
        <div className="card p-4 mx-auto" style={{ maxWidth: "400px" }}>
          <h3 className="text-center">Order Summary</h3>

          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
            className="d-block mx-auto"
            style={{
              width: "120px",
              height: "100px",
              objectFit: "contain"
            }}
          />

          <h5 className="text-center">
            {selectedProduct.name}
          </h5>

          <p>Quantity: {selectedProduct.quantity}</p>

          <h5 className="text-success">
            Total: ₹{(
              selectedProduct.price * selectedProduct.quantity
            ).toLocaleString("en-IN")}
          </h5>

          <hr />

          <h5>Delivery Details</h5>

          <input
            type="text"
            className="form-control mb-2"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            className="form-control mb-2"
            placeholder="Enter Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />

          <textarea
            className="form-control mb-3"
            placeholder="Enter Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <button
            className="btn btn-success w-100"
            onClick={() => {
              if (name === "" || mobile === "" || address === "") {
                alert("Please fill all details");
              } else {
                setSuccess(true);
                setCart([]);
              }
            }}
          >
            Place Order
          </button>

          <button
            className="btn btn-secondary w-100 mt-2"
            onClick={() => setSelectedProduct(null)}
          >
            Back to Cart
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h4>My Shopping Cart</h4>

      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        cart.map((item, index) => {
          total = total + item.price * item.quantity;

          return (
            <div
              className="card p-3 mb-3"
              key={index}
              style={{ width: "350px" }}
            >
              <img
                src={item.image}
                alt={item.name}
                className="d-block mx-auto"
                style={{
                  width: "120px",
                  height: "100px",
                  objectFit: "contain"
                }}
              />

              <h5 className="text-center mt-2">
                {item.name}
              </h5>

              <h6 className="text-success text-center">
                Price: ₹{item.price.toLocaleString("en-IN")}
              </h6>

              <div className="d-flex justify-content-center align-items-center gap-2 mt-2">
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => {
                    let newCart = [...cart];

                    if (newCart[index].quantity > 1) {
                      newCart[index].quantity--;
                      setCart(newCart);
                    }
                  }}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => {
                    let newCart = [...cart];
                    newCart[index].quantity++;
                    setCart(newCart);
                  }}
                >
                  +
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    setCart(cart.filter((x, i) => i !== index));
                  }}
                >
                  Delete
                </button>
              </div>

              <h6 className="text-center mt-3">
                Subtotal: ₹{(
                  item.price * item.quantity
                ).toLocaleString("en-IN")}
              </h6>

              <button
                className="btn btn-warning w-100 mt-2"
                onClick={() => {
                  setSelectedProduct(item);
                  setName("");
                  setMobile("");
                  setAddress("");
                }}
              >
                Buy Now
              </button>
            </div>
          );
        })
      )}

      {cart.length > 0 && (
        <h5>Total: ₹{total.toLocaleString("en-IN")}</h5>
      )}
    </div>
  );
}

export default Card;
