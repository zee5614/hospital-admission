export default function StatsCard({ title, value }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 text-center">
      <h2 className="text-lg font-semibold text-gray-700">{title}</h2>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}
