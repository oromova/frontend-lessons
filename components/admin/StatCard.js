export default function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl bg-white p-6">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
    </div>
  );
}