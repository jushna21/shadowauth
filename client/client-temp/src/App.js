import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/login";
import Dashboard from "./components/dashboard";
import Balance from "./components/balance";
import Transfer from "./components/transfer";
import Transactions from "./components/transactions";
import Profile from "./components/profile";
import Trust from "./components/trustscore";
import Contact from "./components/contact";
import Support from "./components/support";
import Navbar from "./components/navbar";
import GlobalStepUp from "./components/GlobalStepup";
import SecurityLogs from "./components/SecurityLogs";
import SessionLog from "./components/SessionLog";


import useAutoLogout from "./utils/useAutoLogout";
import { TrustProvider } from "./context/TrustContext";

const ProtectedRoute = ({ children }) => {

  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/login" replace />;

};

function App() {

  useAutoLogout();

  return (

    <TrustProvider>

      <Navbar />
       {/* Global Step-Up Modal */}
      <GlobalStepUp />

      <Routes>

        <Route path="/login" element={<Login />} />

        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/balance" element={<ProtectedRoute><Balance /></ProtectedRoute>} />
        <Route path="/transfer" element={<ProtectedRoute><Transfer /></ProtectedRoute>} />
        <Route path="/transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/trust" element={<ProtectedRoute><Trust /></ProtectedRoute>} />
        <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
        <Route path="/support" element={<ProtectedRoute><Support /></ProtectedRoute>} />
        <Route path="/logs" element={<ProtectedRoute><SessionLog /></ProtectedRoute>} />
        <Route
  path="/securitylogs"
  element={
    <ProtectedRoute>
      <SecurityLogs />
    </ProtectedRoute>
  }
/>
      </Routes>

    </TrustProvider>

  );
}

export default App;