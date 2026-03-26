import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./views/Dashboard";
import Planificador from "./views/Planificador";
import Navbar from "./components/Navbar";
import PLanificador from "./views/Planificador";


export default function App() {
  return (
    <BrowserRouter>
    <Navbar />

    <Routes>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/planificador" element={<Planificador />} />
    <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>

    </BrowserRouter>
  );
}