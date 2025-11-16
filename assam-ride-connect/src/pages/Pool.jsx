import { Link } from "react-router-dom";

const demoRides = [
  { id: "r1", from: "Guwahati", to: "Tezpur", date: "2025-11-20", fare: 200 },
  { id: "r2", from: "Jorhat", to: "Dibrugarh", date: "2025-11-22", fare: 150 },
];

export default function Pool() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Find a Ride</h2>
        <Link to="/offer-ride" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Offer a Ride</Link>
      </div>

      <div className="space-y-4">
        {demoRides.map(r => (
          <div key={r.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{r.from} → {r.to}</div>
              <div className="text-sm text-gray-600">Date: {r.date}</div>
            </div>

            <div className="text-right">
              <div className="font-semibold">₹{r.fare}</div>
              <Link to={`/ride/${r.id}`} className="text-sm text-blue-600">Details</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
