import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";

// Public pages
import HomePage from "./pages/Home";
import AboutPage from "./pages/About";
import ContactPage from "./pages/Contact";
import LoginPage from "./pages/Login";
import RegisterPage from "./pages/Register";
import NotFound from "./pages/NotFound";

// Proponent pages
import ProponentDashboard from "./pages/proponent/Dashboard";
import MyApplications from "./pages/proponent/MyApplications";
import NewApplication from "./pages/proponent/NewApplication";
import ApplicationDetails from "./pages/proponent/ApplicationDetails";
import Profile from "./pages/proponent/Profile";

// Scrutiny pages
import ScrutinyDashboard from "./pages/scrutiny/Dashboard";
import ScrutinyQueue from "./pages/scrutiny/Queue";
import ScrutinyReview from "./pages/scrutiny/Review";

// MoM pages
import MomDashboard from "./pages/mom/Dashboard";
import MomQueue from "./pages/mom/Queue";
import MomEditor from "./pages/mom/Editor";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import UserManagement from "./pages/admin/UserManagement";
import RoleAssignment from "./pages/admin/RoleAssignment";
import SectorConfig from "./pages/admin/SectorConfig";
import CategoryConfig from "./pages/admin/CategoryConfig";
import TemplateManager from "./pages/admin/TemplateManager";
import AuditLogs from "./pages/admin/AuditLogs";
import Analytics from "./pages/admin/Analytics";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Proponent routes */}
            <Route element={<ProtectedRoute allowedRoles={["proponent"]} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<ProponentDashboard />} />
                <Route path="/dashboard/new" element={<NewApplication />} />
                <Route path="/dashboard/applications" element={<MyApplications />} />
                <Route path="/dashboard/applications/:id" element={<ApplicationDetails />} />
                <Route path="/dashboard/profile" element={<Profile />} />
              </Route>
            </Route>

            {/* Scrutiny routes */}
            <Route element={<ProtectedRoute allowedRoles={["scrutiny"]} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/scrutiny" element={<ScrutinyDashboard />} />
                <Route path="/scrutiny/queue" element={<ScrutinyQueue />} />
                <Route path="/scrutiny/review/:id" element={<ScrutinyReview />} />
              </Route>
            </Route>

            {/* MoM routes */}
            <Route element={<ProtectedRoute allowedRoles={["mom"]} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/mom" element={<MomDashboard />} />
                <Route path="/mom/queue" element={<MomQueue />} />
                <Route path="/mom/editor/:id" element={<MomEditor />} />
              </Route>
            </Route>

            {/* Admin routes */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<UserManagement />} />
                <Route path="/admin/roles" element={<RoleAssignment />} />
                <Route path="/admin/sectors" element={<SectorConfig />} />
                <Route path="/admin/categories" element={<CategoryConfig />} />
                <Route path="/admin/templates" element={<TemplateManager />} />
                <Route path="/admin/audit" element={<AuditLogs />} />
                <Route path="/admin/analytics" element={<Analytics />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
