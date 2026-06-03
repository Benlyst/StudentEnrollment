import { useState } from "react";

const defaultForm = {
  studentName: "",
  programme: "",
  enrollmentStatus: "",
};

function StudentForm({ onAdd }) {
  const [form, setForm] = useState(defaultForm);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.studentName.trim() || !form.programme.trim() || !form.enrollmentStatus.trim()) return;
    try {
      await onAdd(form);
      setForm(defaultForm);
      setMessage("Student added successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setMessage("Failed to add student.");
    }
  };

  return (
    <div className="border p-4">
      <h2 className="text-xl font-bold text-blue-600 mb-4 text-center">Register New Student</h2>

      <div className="mb-3">
        <label className="block mb-1 text-sm">Student Name</label>
        <input
          type="text"
          value={form.studentName}
          onChange={(e) => setForm({ ...form, studentName: e.target.value })}
          className="border w-full px-2 py-1"
        />
      </div>

      <div className="mb-3">
        <label className="block mb-1 text-sm">Programme</label>
        <input
          type="text"
          value={form.programme}
          onChange={(e) => setForm({ ...form, programme: e.target.value })}
          className="border w-full px-2 py-1"
        />
      </div>

      <div className="mb-3">
        <label className="block mb-1 text-sm">Enrollment Status</label>
        <input
          type="text"
          value={form.enrollmentStatus}
          onChange={(e) => setForm({ ...form, enrollmentStatus: e.target.value })}
          className="border w-full px-2 py-1"
        />
      </div>

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white w-full py-2 hover:bg-blue-700"
      >
        Register Student
      </button>

      {message && <p className="text-green-600 text-sm text-center mt-2">{message}</p>}
    </div>
  );
}

export default StudentForm;
