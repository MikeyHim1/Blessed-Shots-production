import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

// Auth ps
import Login from "../pages/auth/Login.jsx";
import Register from "../pages/auth/Register.jsx";

// Public ps
import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Services from "../pages/public/Services";
import Catalogue from "../pages/public/Catalogue";
import Booking from "../pages/public/Booking";
import Contact from "../pages/public/Contact";
import ProjectDetail from "../pages/public/ProjectDetail";
import ServiceDetail from "../pages/public/ServiceDetail";

// Admin ps
//import AdminDashboard from "../pages/admin/AdminDashboard";
import ContentModeration from "../pages/admin/ContentModeration";
//import Users from "../pages/admin/Users";
//import Transactions from "../pages/admin/Transactionss";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          {/* Auth Rts */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Public Rts */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/catalogue/:slug" element={<ProjectDetail />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />

          {/* Admin Rts 
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/moderation" element={<ContentModeration />} />
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/transactions" element={<Transactions />} />*/}
          <Route path="/admin/moderation" element={<ContentModeration />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;