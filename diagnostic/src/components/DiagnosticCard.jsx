export default function DiagnosticCard({ diagnostic }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold">{diagnostic.testName}</h3>
      <p className="text-sm">Patient: {diagnostic.patientName}</p>
      <p className="text-sm">Status: {diagnostic.status}</p>
      {diagnostic.date && <p className="text-sm">Date: {diagnostic.date}</p>}
    </div>
  );
}
