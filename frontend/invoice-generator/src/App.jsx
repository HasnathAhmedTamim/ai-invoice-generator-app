import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { Toaster } from "react-hot-toast";
import LandingPage from "./pages/LandingPage/LandingPage";
import SignUp from "./pages/Auth/SignUp";
import Login from "./pages/Auth/Login";
import AllInvoices from "./pages/Invoices/AllInvoices";
import Dashboard from "./pages/Dashboard/Dashboard";
import CreateInvoice from "./pages/Invoices/CreateInvoice";
import InvoiceDetail from "./pages/Invoices/InvoiceDetail";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Profile from "./pages/Profile/Profile";

const App = () => {
  return (
    <div className="text-2xl text-red-900">
      <Router>
        <Routes>
          {/* Public Routes*/}
          <Route path="/" element={<LandingPage></LandingPage>} />
          <Route path="/signup" element={<SignUp></SignUp>} />
          <Route path="/login" element={<Login></Login>} />

          {/* Protected routes */}
          <Route path="/" element={<ProtectedRoute></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard></Dashboard>} />
            <Route path="/invoices" element={<AllInvoices></AllInvoices>} />
            <Route
              path="/invoices/new"
              element={<CreateInvoice></CreateInvoice>}
            />
            <Route
              path="/invoices/:id"
              element={<InvoiceDetail></InvoiceDetail>}
            />
            <Route path="/profile" element={<Profile></Profile>} />
          </Route>

          {/* Catch all routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>

      <Toaster
        toastOptions={{ className: "", style: { fontSize: "13px" } }}
        position="top-center"
        reverseOrder={false}
      />
    </div>
  );
};

export default App;
