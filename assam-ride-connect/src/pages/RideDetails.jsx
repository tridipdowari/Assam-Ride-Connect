import { useParams } from "react-router-dom";

export default function RideDetails() {
  const { id } = useParams();

  // demo content - later fetch from backend
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-semibold mb-4">Ride details</h2>
      <div className="bg-white p-6 rounded-xl shadow">
        <p className="text-gray-700">Ride ID: {id}</p>
        <p className="mt-2">(This page will show route, driver info, passengers and live tracking later.)</p>
      </div>
    </div>
  );
}
