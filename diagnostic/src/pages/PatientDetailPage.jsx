import { useParams, Link } from "react-router-dom";

export default function PatientDetailPage({ patients, diagnostics }) {
  const { id } = useParams();
  const patient = patients.find((p) => p.id === id);

  if (!patient) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-bold">Patient Not Found</h2>
        <Link to="/patients" className="text-blue-600 underline">
          Back to Patients
        </Link>
      </div>
    );
  }

  // Filter diagnostics for this patient
  const patientDiagnostics = diagnostics.filter((d) => d.patientId === patient.id);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Patient Details</h2>
        <Link
          to="/patients"
          className="bg-gray-300 text-gray-800 px-3 py-1 rounded hover:bg-gray-400"
        >
          ← Back
        </Link>
      </div>

      {/* Patient Info */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h3 className="text-lg font-semibold mb-2">Personal Information</h3>
        <p><strong>Name:</strong> {patient.name}</p>
        <p><strong>Age:</strong> {patient.age}</p>
        <p><strong>Gender:</strong> {patient.gender || "N/A"}</p>
        <p><strong>Contact:</strong> {patient.contact || "N/A"}</p>
      </div>

      {/* Admission Info */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h3 className="text-lg font-semibold mb-2">Admission Information</h3>
        {patient.status === "Registered" ? (
          <p className="text-gray-600">Not admitted yet.</p>
        ) : (
          <div>
            <p><strong>Status:</strong> {patient.status}</p>
            <p><strong>Ward:</strong> {patient.ward || "N/A"}</p>
            <p><strong>Doctor:</strong> {patient.doctor || "N/A"}</p>
          </div>
        )}
      </div>

      {/* Diagnostics Info */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold mb-2">Diagnostics History</h3>
        {patientDiagnostics.length === 0 ? (
          <p className="text-gray-600">No diagnostic tests ordered.</p>
        ) : (
          <ul className="list-disc pl-5 space-y-1">
            {patientDiagnostics.map((d) => (
              <li key={d.id}>
                <strong>{d.testName}</strong> - {d.status} (
                {d.date || "No Date"})
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
