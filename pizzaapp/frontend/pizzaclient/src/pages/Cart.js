import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { useContext } from 'react';
import AuthContext from './AuthContext';
import { toast } from 'react-toastify';

 function Cart() {

  const { isAuth } = useContext(AuthContext);

  let [cartData, setCartdata] = useState([]);

  // Group cart items 2 per row like in OurPizza
  const cartRows = [];
  for (let i = 0; i < cartData.length; i += 2) {
    cartRows.push(cartData.slice(i, i + 2));
  }

  useEffect(() => {
    axios.get("http://localhost:7000/getcart")
      .then((res) => setCartdata(res.data))
      .catch((err) => console.error(err));
  }, []);

  const totalAmount = cartData.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function handleOrder(item) {
    toast.success(`Order placed successfully! for ${item.name}`, {
      autoClose: 5000,  // auto dismiss after 5 seconds
      closeButton: true, // show close button
    });
  }

  function handleRemove(itemId) {
    axios.delete(`http://localhost:7000/removeFromCart/${itemId}`)
      .then(res => {
        setCartdata(cartData.filter(item => item._id !== itemId));
      })
      .catch(err => console.error(err));
  }

  function handleOrderAll() {
    toast.success(`Order placed successfully! for All Items`, {
      autoClose: 5000,  // auto dismiss after 5 seconds
      closeButton: true, // show close button
    });
  }

 if (!isAuth) {
  return (
    <div className="text-center my-4">
      <h4>Please Login to continue</h4>
    </div>
  );
}

  else {

    return (
      <div className="container my-4">
        {cartRows.length === 0 && <p>Your cart is empty.</p>}

        {cartRows.map((row, rowIndex) => (
          <div className="row mb-4" key={rowIndex}>
            {row.map((item) => (
              <div className="col-md-6 mb-3" key={item._id}>
                <div className="card p-3 h-100">
                  <div className="d-flex flex-column h-100 justify-content-between">
                    <div className="d-flex">
                      <div className="w-75">
                        <h5 className="mb-1">{item.name}</h5>
                        <div className="mb-2">
                          <strong>Toppings :</strong> {item.topping.join(', ')}
                        </div>
                        <div className="mb-1 text-secondary">₹{item.price.toFixed(2)}</div>
                        <div className="mb-2">
                          <strong>Quantity: </strong>{item.quantity}
                        </div>
                      </div>
                      <div className="w-25 d-flex flex-column align-items-center justify-content-center">
                        <img
                          className="img-fluid mb-3"
                          style={{ maxHeight: "110px", objectFit: "contain" }}
                          src={item.image || ""}
                          alt={item.name}
                        />
                      </div>
                    </div>
                    <div className="d-flex justify-content-between">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => handleOrder(item)}
                      >
                        Order
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleRemove(item._id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}

        {cartRows.length > 0 && (
          <div className="d-flex justify-content-end align-items-center gap-3 fw-bold fs-5">
            <div>Total: ₹{totalAmount.toFixed(2)}</div>
            <button className="btn btn-primary btn-sm" onClick={handleOrderAll}>
              Order All
            </button>
          </div>
        )}
      </div>
    );
  }

}
export default Cart;