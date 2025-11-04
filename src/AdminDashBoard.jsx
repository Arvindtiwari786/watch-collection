import { Outlet } from "react-router-dom";
import React, { useState } from "react";
import { Table, Button, Badge, Form } from "react-bootstrap";

const AdminDashBoard = () => {
  const [orders, setOrders] = useState([]);
  const [showProductForm, setShowProductForm] = useState(false);
  const [product, setProduct] = useState({
    name: "",
    brand: "",
    category: "",
    price: "",
    images: "",
  });

  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:5000/orders");
      const data = await res.json();
      setOrders(data);
    } catch (e) {
      console.error(e);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await fetch(`http://localhost:5000/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      fetchOrders(); // refresh
    } catch (e) {
      console.error(e);
    }
  };

  const handleProductChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      let res = await fetch("http://localhost:5000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      if (res.ok) {
        alert("✅ Product Added Successfully!");
        setProduct({ name: "", brand: "", category: "", price: "", images: "" });
        setShowProductForm(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div id="admindata" style={{ padding: 20 }}>
      <h2>📦 Orders Dashboard</h2>
      <div style={{ marginBottom: 12 }}>
        <Button onClick={fetchOrders}>Load Orders</Button>
      </div>

      {orders.length > 0 && (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Address</th>
              <th>Pincode</th>
              <th>Mobile</th>
              <th>Items</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.customer?.name}</td>
                <td>{o.customer?.address}</td>
                <td>{o.customer?.pincode}</td>
                <td>{o.customer?.mobile}</td>
                <td>{o.items?.length}</td>
                <td>{new Date(o.createdAt).toLocaleString()}</td>
                <td>
                  <Badge
                    bg={
                      o.status === "Accepted"
                        ? "success"
                        : o.status === "Shipped"
                        ? "info"
                        : "secondary"
                    }
                  >
                    {o.status || "Pending"}
                  </Badge>
                </td>
                <td>
                  <Button
                    size="sm"
                    variant="success"
                    onClick={() => updateStatus(o.id, "Accepted")}
                    style={{ marginRight: "6px" }}
                  >
                    Accept
                  </Button>
                  <Button
                    size="sm"
                    variant="info"
                    onClick={() => updateStatus(o.id, "Shipped")}
                  >
                    Ship
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <hr />
      <h2>🛒 Product Management</h2>
      <Button
        variant={showProductForm ? "secondary" : "primary"}
        onClick={() => setShowProductForm(!showProductForm)}
      >
        {showProductForm ? "Close Form" : "Add Product"}
      </Button>

      {showProductForm && (
        <Form onSubmit={handleProductSubmit} style={{ marginTop: 16 }}>
          <Form.Group className="mb-3">
            <Form.Label>Product Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={product.name}
              onChange={handleProductChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Brand</Form.Label>
            <Form.Control
              type="text"
              name="brand"
              value={product.brand}
              onChange={handleProductChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control
              type="text"
              name="category"
              value={product.category}
              onChange={handleProductChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Price</Form.Label>
            <Form.Control
              type="number"
              name="price"
              value={product.price}
              onChange={handleProductChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Image URL</Form.Label>
            <Form.Control
              type="text"
              name="images"
              value={product.images}
              onChange={handleProductChange}
              required
            />
          </Form.Group>

          <Button type="submit" variant="success">
            Save Product
          </Button>
        </Form>
      )}
    </div>
  );
};

export default AdminDashBoard;

