import { useState } from "react";
import Button from "../components/Button.jsx";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handle = (e) => {
    e.preventDefault();
    console.log("register", form);
    alert("Register handler called (connect to backend next)");
  };

  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <div className="bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-semibold">Create account</h2>
        <form onSubmit={handle} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm text-gray-700">Full name</label>
            <input name="name" value={form.name} onChange={onChange} required
                   className="w-full mt-1 px-3 py-2 border rounded-lg" />
          </div>

          <div>
            <label className="block text-sm text-gray-700">Email</label>
            <input name="email" value={form.email} onChange={onChange} type="email" required
                   className="w-full mt-1 px-3 py-2 border rounded-lg" />
          </div>

          <div>
            <label className="block text-sm text-gray-700">Password</label>
            <input name="password" value={form.password} onChange={onChange} type="password" required
                   className="w-full mt-1 px-3 py-2 border rounded-lg" />
          </div>

          <div className="flex justify-between items-center">
            <Button type="submit">Register</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
