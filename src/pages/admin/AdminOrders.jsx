import React from "react";
import AdminSidebar from "../../components/admin/Sidebar";
import AdminTable from "../../components/admin/AdminTable";

const AdminOrders = () => {
  const columns = ["OrderID", "Customer", "Product", "Status", "Total"];
  const data = [
    { OrderID: "1001", Customer: "Ijay", Product: "iPhone 15", Status: "Shipped", Total: "₦500,000" },
    { OrderID: "1002", Customer: "Ada", Product: "Laptop X", Status: "Processing", Total: "₦350,000" },
    { OrderID: "1003", Customer: "Chinedu", Product: "Nike Shoes", Status: "Delivered", Total: "₦45,000" },
  ];

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Orders Management</h1>
        <AdminTable columns={columns} data={data} />
      </div>
    </div>
  );
};

export default AdminOrders;
