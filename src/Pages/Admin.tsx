import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "../Components/Admin/AdminLayout";
import Dashboard from "../Components/Admin/Dashboard";
import BusinessList from "../Components/Admin/BusinessList";
import AddBusiness from "../Components/Admin/AddBusiness";
import CategoryList from "../Components/Admin/CategoryList";
import AddCategory from "../Components/Admin/AddCategory";
import VideoList from "../Components/Admin/VideoList";
import AddVideo from "../Components/Admin/AddVideo";
import Settings from "../Components/Admin/Settings";

function Admin() {
  return (
    <AdminLayout>
      <Routes>
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route
          path="dashboard"
          element={<Dashboard />}
        />

        <Route
          path="businesses"
          element={<BusinessList />}
        />

        <Route
          path="businesses/add"
          element={<AddBusiness />}
        />

        <Route
          path="categories"
          element={<CategoryList />}
        />

        <Route
          path="categories/add"
          element={<AddCategory />}
        />

        <Route
          path="videos"
          element={<VideoList />}
        />

        <Route
          path="videos/add"
          element={<AddVideo />}
        />

        <Route
          path="settings"
          element={<Settings />}
        />
      </Routes>
    </AdminLayout>
  );
}

export default Admin;