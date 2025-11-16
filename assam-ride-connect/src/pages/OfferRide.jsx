import { useState } from "react";
import Button from "../components/Button.jsx";

export default function OfferRide() {
  const [form, setForm] = useState({ from: "", to: "", date: "", seats: 1, fare: "" });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    console.log("Offer ride:", form);
    alert("Ride offered (demo). Backend integration next.");
  };

  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Offer a Ride</h2>
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="text-sm text-gray-700">From</label>
            <input name="from" value={form.from} onChange={change} required className="w-full mt-1 px-3 py-2 border rounded-lg" />
          </div>

          <div>
            <label className="text-sm text-gray-700">To</label>
            <input name="to" value={form.to} onChange={change} required className="w-full mt-1 px-3 py-2 border rounded-lg" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-gray-700">Date</label>
              <input name="date" value={form.date} onChange={change} type="date" required className="w-full mt-1 px-3 py-2 border rounded-lg" />
            </div>

            <div>
              <label className="text-sm text-gray-700">Seats</label>
              <input name="seats" value={form.seats} onChange={change} type="number" min="1" className="w-full mt-1 px-3 py-2 border rounded-lg" />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-700">Fare per person (₹)</label>
            <input name="fare" value={form.fare} onChange={change} type="number" className="w-full mt-1 px-3 py-2 border rounded-lg" />
          </div>

          <div className="text-right">
            <Button type="submit">Offer Ride</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
