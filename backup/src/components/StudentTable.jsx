import StudentRow from "./StudentRow";

function StudentTable({ students, onUpdate, onDelete }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
        <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
          Student Records
        </h2>
        <span className="text-xs text-slate-400">
          {students.length} student{students.length !== 1 ? "s" : ""}
        </span>
      </div>

      {students.length === 0 ? (
        <div className="px-6 py-12 text-center text-slate-400 text-sm">
          No students found.
        </div>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-blue-600 text-white text-xs font-semibold uppercase tracking-wide">
              <th className="px-4 py-3 text-left">ID</th>
              <th className="px-4 py-3 text-left">Student Name</th>
              <th className="px-4 py-3 text-left">Programme</th>
              <th className="px-4 py-3 text-left">Enrollment Status</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {students.map((student) => (
              <StudentRow
                key={student.id}
                student={student}
                onUpdate={onUpdate}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentTable;
