using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Phone_Book.Data;
using Phone_Book.DTOs;
using Phone_Book.Models;

namespace Phone_Book.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DepartmentsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DepartmentsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/departments
        [HttpGet]
        public async Task<ActionResult<IEnumerable<DepartmentResponseDto>>> GetAll()
        {
            return await _context.Departments
                .Select(d => new DepartmentResponseDto
                {
                    DepartmentId = d.DepartmentId,
                    DepartmentName = d.DepartmentName
                })
                .ToListAsync();
        }

        // GET: api/departments/5
        [HttpGet("{id}")]
        public async Task<ActionResult<DepartmentResponseDto>> GetById(int id)
        {
            var d = await _context.Departments.FindAsync(id);
            if (d == null)
                return NotFound(new { message = $"Department {id} not found." });

            return new DepartmentResponseDto
            {
                DepartmentId = d.DepartmentId,
                DepartmentName = d.DepartmentName
            };
        }

        // POST: api/departments
        [HttpPost]
        public async Task<ActionResult<DepartmentResponseDto>> Create(DepartmentRequestDto dto)
        {
            var department = new Department { DepartmentName = dto.DepartmentName };
            _context.Departments.Add(department);
            await _context.SaveChangesAsync();

            var response = new DepartmentResponseDto
            {
                DepartmentId = department.DepartmentId,
                DepartmentName = department.DepartmentName
            };
            return CreatedAtAction(nameof(GetById), new { id = department.DepartmentId }, response);
        }

        // PUT: api/departments/5
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, DepartmentRequestDto dto)
        {
            var department = await _context.Departments.FindAsync(id);
            if (department == null)
                return NotFound(new { message = $"Department {id} not found." });

            department.DepartmentName = dto.DepartmentName;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        // DELETE: api/departments/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var department = await _context.Departments.FindAsync(id);
            if (department == null)
                return NotFound(new { message = $"Department {id} not found." });

            _context.Departments.Remove(department);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
