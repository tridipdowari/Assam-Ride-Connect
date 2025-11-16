import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Rent from "./pages/Rent.jsx";
import Pool from "./pages/Pool.jsx";
import OfferRide from "./pages/OfferRide.jsx";
import RideDetails from "./pages/RideDetails.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="pt-20 min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rent" element={<Rent />} />
          <Route path="/pool" element={<Pool />} />
          <Route path="/offer-ride" element={<OfferRide />} />
          <Route path="/ride/:id" element={<RideDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
