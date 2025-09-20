import { useState } from "react";

export default function DiagnosticsPage({ diagnostics, addDiagnostic, patients }) {
  const [patientId, setPatientId] = useState("");
  const [test, setTest] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!patientId || !test || !result) return alert("Fill all fields");
    addDiagnostic({
      id: Date.now().toString(),
      patientId,
      test,
      result,
      date: new Date().toLocaleDateString(),
    });
    setPatientId("");
    setTest("");
    setResult("");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Diagnostics</h2>

      {/* Add diagnostic form */}
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-2 mb-6">
        <select
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
          className="border p-2 rounded flex-1"
        >
          <option value="">Select Patient</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Test Name"
          value={test}
          onChange={(e) => setTest(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <input
          type="text"
          placeholder="Result"
          value={result}
          onChange={(e) => setResult(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Add</button>
      </form>

      {/* Diagnostic history */}
      {diagnostics.length === 0 ? (
        <p className="text-gray-600">No diagnostics recorded yet.</p>
      ) : (
        <div className="space-y-3">
          {diagnostics.map((d) => (
            <div key={d.id} className="border p-3 rounded shadow-sm">
              <p className="font-semibold">
                {patients.find((p) => p.id === d.patientId)?.name || "Unknown Patient"}
              </p>
              <p>Test: {d.test}</p>
              <p>Result: {d.result}</p>
              <p className="text-sm text-gray-500">Date: {d.date}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
