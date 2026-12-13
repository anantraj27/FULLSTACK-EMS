
import LoginLanding from "./pages/LoginLanding";
import { Toaster } from "react-hot-toast";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./pages/Layout";
import Dashboard from "./pages/dashboard";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import PaySlip from "./pages/PaySlip";
import Settings from "./pages/Settings";
import PrintPaySlip from "./pages/PrintPaySlip";
import LoginForm from "./components/LoginForm";

const App = () => {
  return (
    <>
      <Toaster />

      <Routes>
        <Route path="/login" element={<LoginLanding />} />
        <Route path="/login/admin" element=
        {
        <LoginForm 
        role="admin" 
        title="Admin Portal" 
        subtitle="Sign in to manage the employee"
         />
         } 
         />
        <Route path="/login/employees" element={<LoginForm role="employee" 
        title="Employee Portal" 
        subtitle="Sign in to  access your account"
         />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/leave" element={<Leave />} />
          <Route path="/payslip" element={<PaySlip />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        <Route
          path="/print/payslip/:id"
          element={<PrintPaySlip />}
        />

        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />
      </Routes>
    </>
  );
};

export default App;
