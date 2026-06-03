import { useState, useEffect } from "react";
import { fetchStudents, addStudent, updateStudent, deleteStudent } from "./API/StudentAPI";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const data = await fetchStudents();
      setStudents(data);
    } catch (error) {
      console.error("Failed to load students:", error);
    }
  };

  const handleAdd = async (studentData) => {
    await addStudent(studentData);
    await loadStudents();
  };

  const handleUpdate = async (id, updatedData) => {
    await updateStudent(id, updatedData);
    await loadStudents();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student record?")) return;
    await deleteStudent(id);
    await loadStudents();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
        Student Enrollment Management System
      </h1>

      <div className="flex flex-col gap-6 justify-center items-center">
        <StudentTable
          students={students}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
        <div className="flex w-62">
          <StudentForm onAdd={handleAdd} />
        </div>
      </div>
    </div>
  );
}

export default App;