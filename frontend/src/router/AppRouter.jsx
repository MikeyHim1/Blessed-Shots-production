import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout";
import CreatorLayout from "../layouts/CreatorLayout";

// Auth pgs
import Login from "../pages/auth/Login.jsx";
import Register from "../pages/auth/Register.jsx";

// Public pgs
import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Services from "../pages/public/Services";
import Catalogue from "../pages/public/Catalogue";
import Booking from "../pages/public/Booking";
import Contact from "../pages/public/Contact";
import ProjectDetail from "../pages/public/ProjectDetail";
import ServiceDetail from "../pages/public/ServiceDetail";

// Admin pgs
import AdminDashboard from "../pages/admin/AdminDashboard";
import ContentModeration from "../pages/admin/ContentModeration";
import Users from "../pages/admin/Users";
import Creators from "../pages/admin/Creators"; 
import PendingCreators from "../pages/admin/PendingCreators";
import AllContent from "../pages/admin/AllContent";
// import Transactions from "../pages/admin/Transactions"; // uncomment when built

// Creator pgs
import CreatorDashboard from "../pages/creator/CreatorDashboard";
import MyContent from "../pages/creator/MyContent";
import UploadContent from "../pages/creator/UploadContent";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* ── Public Routes (MainLayout: Navbar + Footer) ── */}
        <Route element={<MainLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/catalogue/:slug" element={<ProjectDetail />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
        </Route>

        {/* ── Admin Routes (AdminLayout: Sidebar + Header) ── */}
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/moderation" element={<ContentModeration />} />
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/creators" element={<Creators />} />
          <Route path="/admin/creators/pending" element={<PendingCreators />} />
          <Route path="/admin/content" element={<AllContent />} />
          {/* <Route path="/admin/transactions" element={<Transactions />} /> */}
        </Route>

        {/* ── Creator Routes (CreatorLayout: Sidebar + Header) ── */}
        <Route element={<CreatorLayout />}>
          <Route path="/creator" element={<CreatorDashboard />} />
          <Route path="/creator/my-content" element={<MyContent />} />
          <Route path="/creator/upload" element={<UploadContent />} />
          <Route path="/creator/upload/:id" element={<UploadContent />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;