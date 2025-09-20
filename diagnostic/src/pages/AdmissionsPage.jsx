import { useState } from "react";

export default function AdmissionsPage({ patients, updateAdmission }) {
  const [bed, setBed] = useState("");
  const [doctor, setDoctor] = useState("");

  const handleAssign = (patientId) => {
    if (!bed || !doctor) return alert("Please provide bed & doctor");
    updateAdmission(patientId, {
      bed,
      doctor,
      status: "Admitted",
    });
    setBed("");
    setDoctor("");
  };

  const handleDischarge = (patientId) => {
    updateAdmission(patientId, { status: "Discharged", bed: null, doctor: null });
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Admissions</h2>

      {patients.length === 0 ? (
        <p>No patients available</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {patients.map((p) => (
            <div key={p.id} className="border rounded-lg p-4 shadow-sm">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-gray-600">Status: {p.status}</p>
              {p.bed && <p>Bed: {p.bed}</p>}
              {p.doctor && <p>Doctor: {p.doctor}</p>}

              {p.status === "Registered" && (
                <div className="mt-3 space-y-2">
                  <input
                    type="text"
                    placeholder="Bed Number"
                    value={bed}
                    onChange={(e) => setBed(e.target.value)}
                    className="border p-2 w-full rounded"
                  />
                  <input
                    type="text"
                    placeholder="Doctor Name"
                    value={doctor}
                    onChange={(e) => setDoctor(e.target.value)}
                    className="border p-2 w-full rounded"
                  />
                  <button
                    onClick={() => handleAssign(p.id)}
                    className="bg-green-600 text-white px-4 py-2 rounded w-full"
                  >
                    Assign Bed & Doctor
                  </button>
                </div>
              )}

              {p.status === "Admitted" && (
                <button
                  onClick={() => handleDischarge(p.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded mt-3 w-full"
                >
                  Discharge
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
