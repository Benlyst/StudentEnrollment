import StudentRow from "./StudentRow";

function StudentTable({ students, onUpdate, onDelete }) {
  return (
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr className="bg-blue-600 text-white">
          <th className="px-4 py-2 text-left">Student Name</th>
          <th className="px-4 py-2 text-left">Programme</th>
          <th className="px-4 py-2 text-left">Enrollment Status</th>
          <th className="px-4 py-2 text-left">Action</th>
        </tr>
      </thead>
      <tbody>
        {students.length === 0 ? (
          <tr>
            <td colSpan="4" className="px-4 py-6 text-center text-gray-400">
              No students found.
            </td>
          </tr>
        ) : (
          students.map((student) => (
            <StudentRow
              key={student.id}
              student={student}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))
        )}
      </tbody>
    </table>
  );
}

export default StudentTable;
