import { BrowserRouter,Routes,Route } from "react-router-dom";
import Events from "./pages/Events";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import EventDetails from "./pages/EventDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import "./App.css";

export default function App(){
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Events/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/event/:id" element={<EventDetails/>}/>
        <Route path="/dashboard"
          element={<ProtectedRoute><Dashboard/></ProtectedRoute>}
        />
      </Routes>
    </BrowserRouter>
  );
}
