import { Link } from "react-router-dom";

export default function PatientCard({ patient }) {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
      <h3 className="text-lg font-semibold text-blue-700">
        <Link to={`/patients/${patient.id}`} className="hover:underline">
          {patient.name}
        </Link>
      </h3>
      <p className="text-sm">Age: {patient.age}</p>
      <p className="text-sm">Status: {patient.status || "Registered"}</p>
      {patient.ward && <p className="text-sm">Ward: {patient.ward}</p>}
      {patient.doctor && <p className="text-sm">Doctor: {patient.doctor}</p>}
    </div>
  );
}
