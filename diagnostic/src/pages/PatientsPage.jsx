import { useState } from "react";

export default function PatientsPage({ patients, addPatient }) {
  const [form, setForm] = useState({ name: "", age: "", contact: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    addPatient({ ...form, id: Date.now(), status: "Registered" });
    setForm({ name: "", age: "", contact: "" });
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Patients</h2>
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow-md mb-6 flex gap-2">
        <input type="text" placeholder="Name" className="border p-2 rounded flex-1"
          value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input type="number" placeholder="Age" className="border p-2 rounded w-24"
          value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} required />
        <input type="text" placeholder="Contact" className="border p-2 rounded flex-1"
          value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} />
        <button className="bg-blue-600 text-white px-4 rounded">Add</button>
      </form>

      <ul className="space-y-3">
        {patients.map(p => (
          <li key={p.id} className="bg-gray-100 p-4 rounded shadow">
            <span className="font-semibold">{p.name}</span> (Age: {p.age}) - {p.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
