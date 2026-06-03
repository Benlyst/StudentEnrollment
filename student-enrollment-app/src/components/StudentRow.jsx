import { useState } from "react";

function StudentRow({ student, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editStatus, setEditStatus] = useState(student.enrollmentStatus);

  const handleSave = async () => {
    await onUpdate(student.id, { enrollmentStatus: editStatus });
    setEditing(false);
  };

  const statusColor =
    student.enrollmentStatus === "Active"
      ? "text-green-600 font-semibold"
      : student.enrollmentStatus === "Pending"
      ? "text-orange-500 font-semibold"
      : "";

  return (
    <tr className="border-b">
      <td className="px-4 py-2 text-sm">{student.studentName}</td>
      <td className="px-4 py-2 text-sm">{student.programme}</td>
      <td className="px-4 py-2 text-sm">
        {editing ? (
          <input
            type="text"
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value)}
            className="border px-2 py-1 w-full"
          />
        ) : (
          <span className={statusColor}>{student.enrollmentStatus}</span>
        )}
      </td>
      <td className="px-4 py-2">
        <div className="flex gap-2">
          {editing ? (
            <>
              <button
                onClick={handleSave}
                className="bg-green-500 text-white px-3 py-1 text-sm hover:bg-green-600"
              >
                Save
              </button>
              <button
                onClick={() => setEditing(false)}
                className="bg-gray-300 text-gray-700 px-3 py-1 text-sm hover:bg-gray-400"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => { setEditing(true); setEditStatus(student.enrollmentStatus); }}
                className="bg-blue-500 text-white px-3 py-1 text-sm hover:bg-blue-600"
              >
                Update
              </button>
              <button
                onClick={() => onDelete(student.id)}
                className="bg-red-500 text-white px-3 py-1 text-sm hover:bg-red-600"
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
