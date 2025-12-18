import React from "react";
import AdminSidebar from "../../components/admin/Sidebar";
import AdminTable from "../../components/admin/AdminTable";

const AdminUsers = () => {
  const columns = ["UserID", "Name", "Email", "Role", "Status"];
  const data = [
    { UserID: 1, Name: "Ijay", Email: "ijay@example.com", Role: "Customer", Status: "Active" },
    { UserID: 2, Name: "Ada", Email: "ada@example.com", Role: "Customer", Status: "Active" },
    { UserID: 3, Name: "Admin", Email: "admin@example.com", Role: "Admin", Status: "Active" },
  ];

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Users Management</h1>
        <AdminTable columns={columns} data={data} />
      </div>
    </div>
  );
};

export default AdminUsers;
