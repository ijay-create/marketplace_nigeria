import React from "react";
import AdminSidebar from "../../components/admin/Sidebar";
import AdminCard from "../../components/admin/AdminCard";
import AdminTable from "../../components/admin/AdminTable";
import AdminButton from "../../components/admin/AdminButton";


const AdminDashboard = () => {
  return (
    <div className="admin-layout">
      < AdminSidebar />


      <div className="admin-content">
        <h1>Dashboard</h1>

        <div className="cards-container">
          <AdminCard title="Total Products" value="120" />
          <AdminCard title="Orders Today" value="25" />
          <AdminCard title="Total Users" value="350" />
          <AdminCard title="Revenue" value="₦1,200,000" />
        </div>
 
      </div>
    </div>
  );
};

export default AdminDashboard;
