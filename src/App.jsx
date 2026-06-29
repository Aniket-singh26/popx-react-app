import { Routes, Route, Navigate } from "react-router-dom";
import MobileFrame from "./components/MobileFrame";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AccountSettings from "./pages/AccountSettings";
import { UserProvider } from "./context/UserContext";

export default function App() {
  return (
    <UserProvider>
      <MobileFrame>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/account" element={<AccountSettings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MobileFrame>
    </UserProvider>
  );
}
