import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Welcome from "./pages/Welcome";
import Home from "./pages/Home";
import SchemeDetail from "./pages/SchemeDetail";
import AIVerification from "./pages/AIVerification";
import Profile from "./pages/Profile";
import Upload from "./pages/Upload";
import ProcessStatus from "./pages/ProcessStatus";
import History from "./pages/History";
import "./App.css";

function ProtectedRoutes() {
  const { isLoggedIn } = useApp();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Welcome />} />
        <Route path="schemes" element={<Home />} />
        <Route path="scheme/:id" element={<SchemeDetail />} />
        <Route path="verify" element={<AIVerification />} />
        <Route path="profile" element={<Profile />} />
        <Route path="upload" element={<Upload />} />
        <Route path="process" element={<ProcessStatus />} />
        <Route path="history" element={<History />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/*" element={<ProtectedRoutes />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
