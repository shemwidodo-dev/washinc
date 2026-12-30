import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Tracking from "./pages/Tracking";
import Order from "./pages/customer/Order";
import NotFound from "./pages/NotFound";
import AdminLayout from "./components/AdminLayout";
import Admin from "./pages/admin/Admin";
import Boss from "./pages/boss/Boss";
import Auth from "./pages/Auth";
import ProtectedRoute from "./components/ProtectedRoute";
import MyOrders from "./pages/customer/MyOrders";
import MyOrdersDetail from "./pages/customer/MyOrdersDetail";
import AdminOrder from "./pages/admin/AdminOrder";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/tracking/:trackingCode" element={<Tracking />} />
        <Route element={<ProtectedRoute roles={["customer"]} />}>
          <Route path="/order" element={<Order />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/my-orders/:id" element={<MyOrdersDetail />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route element={<AdminLayout />}>
        <Route
          element={<ProtectedRoute roles={["admin", "boss", "superadmin"]} />}
        >
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/orders/:id" element={<AdminOrder />} />
        </Route>
        <Route element={<ProtectedRoute roles={["boss", "superadmin"]} />}>
          <Route path="/boss" element={<Boss />} />
        </Route>
      </Route>
      <Route path="/login" element={<Auth />} />
      <Route path="/register" element={<Auth register />} />
    </Routes>
  );
}

export default App;
