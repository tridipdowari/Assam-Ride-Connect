import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handle = (e) => {
    e.preventDefault();
    // placeholder: later connect to backend
    console.log("login:", email, password);
    alert("Login handler called (connect to backend next)");
  };

  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <div className="bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-semibold">Login</h2>
        <form onSubmit={handle} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm text-gray-700">Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" required
                   className="w-full mt-1 px-3 py-2 border rounded-lg" />
          </div>

          <div>
            <label className="block text-sm text-gray-700">Password</label>
            <input value={password} onChange={e => setPassword(e.target.value)} type="password" required
                   className="w-full mt-1 px-3 py-2 border rounded-lg" />
          </div>

          <div className="flex justify-between items-center">
            <Button type="submit">Login</Button>
            <Link to="/register" className="text-sm text-blue-600">Create account</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
