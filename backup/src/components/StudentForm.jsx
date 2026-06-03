import { useState } from "react";

const PROGRAMMES = [
  "Software Engineering",
  "Data Science",
  "Information Systems",
  "Computer Science",
  "Cybersecurity",
];

const STATUSES = ["Active", "Pending", "Inactive"];

const defaultForm = {
  studentName: "",
  programme: "",
  enrollmentStatus: "Pending",
};

function StudentForm({ onAdd }) {
  const [form, setForm] = useState(defaultForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.studentName.trim() || !form.programme) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    try {
      await onAdd(form);
      setForm(defaultForm);
      setMessage("Student registered successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setError("Failed to register student.");
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <h2 className="text-lg font-bold text-blue-600 mb-4">Register New Student</h2>

      <div className="flex flex-col gap-3">

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-600">Student Name</label>
          <input
            type="text"
            placeholder="e.g. John Tan"
            value={form.studentName}
            onChange={(e) => setForm({ ...form, studentName: e.target.value })}
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-600">Programme</label>
          <select
            value={form.programme}
            onChange={(e) => setForm({ ...form, programme: e.target.value })}
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">Select programme</option>
            {PROGRAMMES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-600">Enrollment Status</label>
          <select
            value={form.enrollmentStatus}
            onChange={(e) => setForm({ ...form, enrollmentStatus: e.target.value })}
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors"
        >
          Register Student
        </button>

        {message && <p className="text-green-600 text-sm text-center">{message}</p>}
      </div>
    </div>
  );
}

export default StudentForm;
