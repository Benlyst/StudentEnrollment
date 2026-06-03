import axios from "axios";

const API_URL = "http://localhost:5000/api/students";

// D1 - Fetch all students
export const fetchStudents = async () => {
  try {
    const response = await axios.get(API_URL);
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching students:", error);
    throw error;
  }
};

// D2 - Add a new student
export const addStudent = async (student) => {
  try {
    const response = await axios.post(API_URL, student);
    return response.data;
  } catch (error) {
    console.error("Error adding student:", error);
    throw error;
  }
};

// D3 - Update enrollment status
export const updateStudent = async (id, updatedStudent) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, updatedStudent);
    return response.data;
  } catch (error) {
    console.error("Error updating student:", error);
    throw error;
  }
};

// D4 - Delete a student
export const deleteStudent = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting student:", error);
    throw error;
  }
};
