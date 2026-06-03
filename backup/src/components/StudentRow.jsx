import { useState } from "react";

const STATUSES = ["Active", "Pending", "Inactive"];

function StudentRow({ student, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editStatus, setEditStatus] = useState(student.enrollmentStatus);

  const statusStyles = {
    Active:   "bg-green-100 text-green-700 border border-green-300",
    Pending:  "bg-orange-100 text-orange-600 border border-orange-300",
    Inactive: "bg-gray-100 text-gray-500 border border-gray-300",
  };

  const handleSave = async () => {
    await onUpdate(student.id, { enrollmentStatus: editStatus });
    setEditing(false);
  };

  return (
    <tr className="hover:bg-slate-50 transition-colors">
      <td className="px-4 py-3 text-sm font-medium text-slate-800">{student.id}</td>
      <td className="px-4 py-3 text-sm text-slate-700">{student.studentName}</td>
      <td className="px-4 py-3 text-sm text-slate-600">{student.programme}</td>
      <td className="px-4 py-3">
        {editing ? (
          <select
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value)}
            className="border border-slate-300 rounded-lg px-2 py-1 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        ) : (
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[student.enrollmentStatus] || statusStyles.Inactive}`}>
            {student.enrollmentStatus}
          </span>
        )}
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          {editing ? (
            <>
              <button
                onClick={handleSave}
                className="text-xs bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg transition-colors"
              >
                Save
              </button>
              <button
                onClick={() => setEditing(false)}
                className="text-xs bg-slate-200 hover:bg-slate-300 text-slate-700 px-3 py-1 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setEditing(true)}
                className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 px-3 py-1 rounded-lg border border-blue-200 transition-colors"
              >
                Update
              </button>
              <button
                onClick={() => onDelete(student.id)}
                className="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition-colors"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}

export default StudentRow;
