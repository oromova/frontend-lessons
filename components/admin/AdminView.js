import StatCard from "./StatCard";
import StudentsTable from "./StudentsTable";

export default function AdminView({ stats }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <StatCard label="O'quvchilar" value={stats.totalStudents} />
        <StatCard label="Tugatilgan darslar" value={stats.totalCompleted} />
        <StatCard label="Shu hafta faol" value={stats.activeThisWeek} />
      </div>

      <section aria-labelledby="students-title">
        <h2 id="students-title" className="mb-4 text-lg font-semibold">
          O'quvchilar
        </h2>
        <StudentsTable students={stats.students} />
      </section>
    </div>
  );
}