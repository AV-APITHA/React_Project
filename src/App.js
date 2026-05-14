import React, { useState } from "react";

function App() {
  const [product, setProduct] = useState({
    name: "Laptop",
    price: 50000,
    brand: "Dell"
  });

  // 15 Products
  const products = [
    { name: "Phone", price: 20000, brand: "Samsung" },
    { name: "Headphones", price: 3000, brand: "Sony" },
    { name: "Smart Watch", price: 7000, brand: "Apple" },
    { name: "Tablet", price: 25000, brand: "Lenovo" },
    { name: "Camera", price: 45000, brand: "Canon" },
    { name: "Keyboard", price: 1500, brand: "Logitech" },
    { name: "Mouse", price: 1200, brand: "HP" },
    { name: "Monitor", price: 18000, brand: "LG" },
    { name: "Printer", price: 9500, brand: "Epson" },
    { name: "Speaker", price: 4000, brand: "JBL" },
    { name: "Power Bank", price: 2200, brand: "Mi" },
    { name: "Router", price: 3500, brand: "TP-Link" },
    { name: "Gaming Console", price: 45000, brand: "Sony" },
    { name: "External Hard Disk", price: 6000, brand: "Seagate" },
    { name: "Microphone", price: 5000, brand: "Blue Yeti" }
  ];

  const changeProduct = () => {
    const randomProduct =
      products[Math.floor(Math.random() * products.length)];

    setProduct(randomProduct);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Product Details</h1>

      <p><b>Name:</b> {product.name}</p>
      <p><b>Price:</b> ₹{product.price}</p>
      <p><b>Brand:</b> {product.brand}</p>

      <button onClick={changeProduct}>
        Change Product
      </button>
    </div>
  );
}

export default App;

