import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "10px", background: "#f5f5f5", display: "flex", gap: "20px" }}>
      <Link to="/">Home</Link>
      <Link to="/add-product">Add Product</Link>
    </nav>
  );
};

export default Navbar;
