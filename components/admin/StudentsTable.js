import { formatDate } from "@/lib/format";

export default function StudentsTable({ students }) {
  if (students.length === 0) {
    return <p className="rounded-2xl bg-white p-6 text-muted">Hali hech kim ro'yxatdan o'tmagan.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-2xl bg-white">
      <table className="w-full min-w-3xl text-left text-sm">
        <caption className="sr-only">O'quvchilar va ularning progressi</caption>
        <thead className="border-b border-line whitespace-nowrap text-muted">
          <tr>
            <th scope="col" className="px-6 py-4 font-medium">
              O'quvchi
            </th>
            <th scope="col" className="px-6 py-4 font-medium">
              Ro'yxatdan o'tgan
            </th>
            <th scope="col" className="px-6 py-4 font-medium">
              Tugatgan darslar
            </th>
            <th scope="col" className="px-6 py-4 font-medium">
              Oxirgi dars
            </th>
            <th scope="col" className="px-6 py-4 font-medium">
              Oxirgi faollik
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {students.map((student) => (
            <tr key={student.id}>
              <th scope="row" className="px-6 py-4 font-normal">
                <span className="block font-semibold">{student.full_name ?? "Ismsiz"}</span>
                <span className="text-muted">{student.email}</span>
              </th>
              <td className="px-6 py-4">{formatDate(student.created_at)}</td>
              <td className="px-6 py-4 font-semibold">{student.completedCount}</td>
              <td className="px-6 py-4">{student.lastLesson ?? <span className="text-muted">Hali boshlamagan</span>}</td>
              <td className="px-6 py-4">{formatDate(student.lastActive)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}