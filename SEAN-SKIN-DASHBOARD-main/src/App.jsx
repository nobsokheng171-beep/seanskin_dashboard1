import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Components
import Sidebar from './components/admin/Sidebar';
import ProtectedRoute from './components/admin/ProtectedRoute';

// Admin Pages
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ProductManagement from './pages/admin/ProductManagement';
import CategoryManagement from './pages/admin/CategoryManagement';
import OrderManagement from './pages/admin/OrderManagement';
import ContentManagement from './pages/admin/ContentManagement';
import Messages from './pages/admin/Messages';
import Settings from './pages/admin/Settings';

// Layout ដែលមាន Sidebar
const AdminLayout = () => (
  <div className="flex bg-[#FBF9F5] min-h-screen">
    <Sidebar />
    <div className="flex-1 p-8 text-[#2D312E]">
      <Outlet />
    </div>
  </div>
);

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* បើគេចូលលីងដើម ឱ្យ Redirect ទៅ /admin ភ្លាម */}
          <Route path="/" element={<Navigate to="/admin" replace />} />

          {/* Login */}
          <Route path="/admin/login" element={<Login />} />

          {/* Admin ដែលត្រូវបានការពារ */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="products" element={<ProductManagement />} />
            <Route path="categories" element={<CategoryManagement />} />
            <Route path="orders" element={<OrderManagement />} />
            <Route path="content" element={<ContentManagement />} />
            <Route path="messages" element={<Messages />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;