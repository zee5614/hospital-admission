import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-blue-900 text-white flex flex-col">
      <h1 className="text-2xl font-bold p-6">🏥 Admin Suite</h1>
      <nav className="flex-1 p-4 space-y-4">
        <Link to="/dashboard" className="block hover:underline">Dashboard</Link>
        <Link to="/patients" className="block hover:underline">Patients</Link>
        <Link to="/admissions" className="block hover:underline">Admissions</Link>
        <Link to="/diagnostics" className="block hover:underline">Diagnostics</Link>
      </nav>
    </aside>
  );
}
