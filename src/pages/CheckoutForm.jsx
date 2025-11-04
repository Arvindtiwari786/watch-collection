import React, { useState } from "react";
import BackEndBase from "../utils/BackEndBase";


const CheckoutForm = ({ cartItems, onClose, onOrderSuccess }) => {
  const [form, setForm] = useState({
    name: "",
    address: "",
    pincode: "",
    mobile: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const orderData = {
      customer: form,
      items: cartItems,
      createdAt: new Date(),
      status: "Pending",
    };

    try {
      let res = await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        alert("✅ Your order is successfully ordered!");
        onOrderSuccess(orderData);
        onClose();
      } else {
        alert("❌ Failed to place order!");
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Error while placing order!");
    }
  };

  return (
    <div style={{ border: "1px solid gray", padding: 16, marginTop: 16 }}>
      <h3>Checkout Form</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="text"
          name="address"
          placeholder="Enter Shipping Address"
          value={form.address}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="text"
          name="pincode"
          placeholder="Enter Pincode"
          value={form.pincode}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="text"
          name="mobile"
          placeholder="Enter Mobile Number"
          value={form.mobile}
          onChange={handleChange}
          required
        />
        <br />
        <button type="submit">Submit Order</button>
        <button type="button" onClick={onClose} style={{ marginLeft: 10 }}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default CheckoutForm;
