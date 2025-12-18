import React from "react";
import AdminSidebar from "../../components/admin/Sidebar";
import AdminTable from "../../components/admin/AdminTable";
import AdminButton from "../../components/admin/AdminButton";

const AdminProducts = () => {
  const columns = ["ID", "Name", "Category", "Price", "Stock"];
  const data = [
    { ID: 1, Name: "iPhone 15", Category: "Phones", Price: "₦500,000", Stock: 15 },
    { ID: 2, Name: "Laptop X", Category: "Electronics", Price: "₦350,000", Stock: 10 },
    { ID: 3, Name: "Nike Shoes", Category: "Fashion", Price: "₦45,000", Stock: 50 },
  ];

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Products Management</h1>

        <AdminButton>Add New Product</AdminButton>

        <AdminTable columns={columns} data={data} />
      </div>
    </div>
  );
};

export default AdminProducts;
