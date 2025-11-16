import { Link } from "react-router-dom";

export default function CarCard({ car }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 flex flex-col">
      <div className="h-40 rounded-md bg-gray-100 overflow-hidden flex items-center justify-center">
        {car?.imageUrl ? (
          <img src={car.imageUrl} alt={car.name} className="w-full h-full object-cover" />
        ) : (
          <div className="text-gray-400">No image</div>
        )}
      </div>

      <div className="mt-3 flex-1">
        <h3 className="font-semibold text-lg">{car?.name || "Car Model"}</h3>
        <p className="text-sm text-gray-600 mt-1">{car?.type || "Hatchback"}</p>
        <p className="text-sm text-gray-600 mt-1">Location: {car?.location || "Guwahati"}</p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-500">From</div>
          <div className="font-semibold">₹{car?.pricePerHour || 150}/hr</div>
        </div>

        <Link to={`/rent?car=${car?.id || "1"}`} className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm">
          Book
        </Link>
      </div>
    </div>
  );
}
