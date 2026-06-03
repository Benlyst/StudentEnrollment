using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentEnrollment.API.Data;
using StudentEnrollment.API.Models.Domain;
using StudentEnrollment.API.Models.DTO;

namespace StudentEnrollment.API.Controllers
{
    [ApiController]
    [Route("api/students")]
    public class StudentsController(StudentDbContext dbContext) : ControllerBase
    {
        private readonly StudentDbContext _dbContext = dbContext;

        // B1 - GET /api/students
        [HttpGet]
        public IActionResult GetAllStudents()
        {
            var students = _dbContext.Students.ToList();

            var studentsDTO = students.Select(s => new StudentDTO
            {
                Id               = s.Id,
                StudentName      = s.StudentName,
                Programme        = s.Programme,
                EnrollmentStatus = s.EnrollmentStatus
            }).ToList();

            return Ok(studentsDTO);
        }

        // B2 - POST /api/students
        [HttpPost]
        public IActionResult CreateStudent([FromBody] CreateStudentDTO dto)
        {
            var student = new Student
            {
                StudentName      = dto.StudentName,
                Programme        = dto.Programme,
                EnrollmentStatus = dto.EnrollmentStatus
            };

            _dbContext.Students.Add(student);
            _dbContext.SaveChanges();

            var result = new StudentDTO
            {
                Id               = student.Id,
                StudentName      = student.StudentName,
                Programme        = student.Programme,
                EnrollmentStatus = student.EnrollmentStatus
            };

            return CreatedAtAction(nameof(GetAllStudents), new { id = student.Id }, result);
        }

        // B3 - PUT /api/students/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateEnrollmentStatus(int id, [FromBody] UpdateEnrollmentDTO dto)
        {
            var student = _dbContext.Students.FirstOrDefault(s => s.Id == id);
            if (student == null)
                return NotFound(new { message = $"Student with Id {id} not found." });

            student.EnrollmentStatus = dto.EnrollmentStatus;
            _dbContext.SaveChanges();

            var result = new StudentDTO
            {
                Id               = student.Id,
                StudentName      = student.StudentName,
                Programme        = student.Programme,
                EnrollmentStatus = student.EnrollmentStatus
            };

            return Ok(result);
        }

        // B4 - DELETE /api/students/{id}
        [HttpDelete("{id}")]
        public IActionResult DeleteStudent(int id)
        {
            var student = _dbContext.Students.FirstOrDefault(s => s.Id == id);
            if (student == null)
                return NotFound(new { message = $"Student with Id {id} not found." });

            _dbContext.Students.Remove(student);
            _dbContext.SaveChanges();

            return NoContent();
        }
    }
}
