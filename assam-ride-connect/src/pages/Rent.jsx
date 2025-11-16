import CarCard from "../components/CarCard.jsx";

const demoCars = [
  { id: "1", name: "Maruti Swift", type: "Hatchback", pricePerHour: 150, location: "Guwahati" },
  { id: "2", name: "Hyundai Creta", type: "SUV", pricePerHour: 350, location: "Jorhat" },
  { id: "3", name: "Toyota Innova", type: "MPV", pricePerHour: 500, location: "Dibrugarh" },
];

export default function Rent() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-semibold mb-6">Available Cars for Rent</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {demoCars.map(car => <CarCard key={car.id} car={car} />)}
      </div>
    </div>
  );
}
