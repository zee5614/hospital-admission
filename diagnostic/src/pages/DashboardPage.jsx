import StatsCard from "../components/StatsCard";

export default function DashboardPage({ patients, diagnostics }) {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatsCard title="Total Patients" value={patients.length} />
      <StatsCard title="Admissions" value={patients.filter(p => p.status !== "Discharged").length} />
      <StatsCard title="Diagnostics" value={diagnostics.length} />
    </div>
  );
}
