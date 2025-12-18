import React from "react";

const AdminButton = ({ children, onClick, type = "button" }) => (
  <button className="admin-btn" onClick={onClick} type={type}>
    {children}
  </button>
);

export default AdminButton;

