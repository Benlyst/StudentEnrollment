import { useState, useEffect } from "react";
import { fetchStudents, addStudent, updateStudent, deleteStudent } from "./API/StudentAPI";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  // D1 - Load students on page load using useEffect
  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    setLoading(true);
    try {
      const data = await fetchStudents();
      setStudents(data);
    } catch (error) {
      console.error("Failed to load students:", error);
    } finally {
      setLoading(false);
    }
  };

  // D2 - Register new student
  const handleAdd = async (studentData) => {
    await addStudent(studentData);
    await loadStudents();
  };

  // D3 - Update enrollment status
  const handleUpdate = async (id, updatedData) => {
    await updateStudent(id, updatedData);
    await loadStudents();
  };

  // D4 - Delete student
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student record?")) return;
    await deleteStudent(id);
    await loadStudents();
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-slate-800">
            Student Enrollment Management System
          </h1>
        </div>
      </header>

      {/* Main layout - form on left, table on right (like lecturer's bookstore) */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Left - Registration Form */}
          <div className="lg:w-80 flex-shrink-0">
            <StudentForm onAdd={handleAdd} />
          </div>

          {/* Right - Student Table */}
          <div className="flex-1">
            {loading ? (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm px-6 py-12 text-center text-slate-400 text-sm">
                Loading...
              </div>
            ) : (
              <StudentTable
                students={students}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            )}
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
