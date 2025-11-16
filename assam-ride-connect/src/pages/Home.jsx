import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <section className="rounded-xl overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-12">
        <h1 className="text-4xl md:text-5xl font-extrabold">Assam Ride Connect</h1>
        <p className="mt-4 max-w-2xl">
          A simple and smart way to rent cars and share rides across Assam.
          Affordable. Secure. Convenient.
        </p>

        <div className="mt-8 flex gap-4">
          <Link to="/rent" className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold">
            Rent a Car
          </Link>
          <Link to="/pool" className="px-6 py-3 bg-white/20 text-white rounded-xl font-semibold">
            Find a Ride
          </Link>
        </div>
      </section>

      <section className="mt-10 grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold">Car Rental</h3>
          <p className="text-sm text-gray-600 mt-2">Book local cars at affordable prices with instant confirmation.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold">Car Pooling</h3>
          <p className="text-sm text-gray-600 mt-2">Share rides, save money, and contribute to greener Assam.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold">Live Tracking</h3>
          <p className="text-sm text-gray-600 mt-2">Track rides in real-time for safe and smooth travel.</p>
        </div>
      </section>
    </div>
  );
}
