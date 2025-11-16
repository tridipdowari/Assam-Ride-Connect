import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 bg-white/90 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-extrabold text-blue-600">
          Assam Ride Connect
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/rent" className="text-sm font-medium hover:text-blue-600">
            Rent a Car
          </Link>

          <Link to="/pool" className="text-sm font-medium hover:text-blue-600">
            Find Pool
          </Link>

          <Link
            to="/offer-ride"
            className="text-sm font-medium hover:text-blue-600"
          >
            Offer Ride
          </Link>

          <Link
            to="/login"
            className="ml-4 px-3 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}
