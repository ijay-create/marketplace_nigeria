import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => (
  <aside className="sidebar">
    <h3>Admin Panel</h3>
    <ul>
      <li><Link to="/admin">Dashboard</Link></li>
      <li><Link to="/admin/products">Products</Link></li>
      <li><Link to="/admin/orders">Orders</Link></li>
      <li><Link to="/admin/users">Users</Link></li>
    </ul>
  </aside>
);

export default Sidebar;
