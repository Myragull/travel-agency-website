
import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "../pages/admin/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
import AllUsers from "../pages/admin/AllUsers";
import AITrips from "../pages/admin/AITrips";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Redirect root to admin dashboard */}
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
      
      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="all-users" element={<AllUsers />} />
        <Route path="ai-trips" element={<AITrips />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
