using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Phone_Book.Data;
using Phone_Book.DTOs;
using Phone_Book.Models;

namespace Phone_Book.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeesController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IHttpClientFactory _httpClientFactory;

        public EmployeesController(AppDbContext context, IHttpClientFactory httpClientFactory)
        {
            _context = context;
            _httpClientFactory = httpClientFactory;
        }

        // GET: api/employees
        [HttpGet]
        public async Task<ActionResult<IEnumerable<EmployeeResponseDto>>> GetAll()
        {
            return await _context.Employees
                .Include(e => e.Department)
                .Include(e => e.Position)
                .Select(e => new EmployeeResponseDto
                {
                    EmployeeNo     = e.EmployeeNo,
                    EmployeeName   = e.EmployeeName,
                    Gender         = e.Gender,
                    DepartmentId   = e.DepartmentId,
                    DepartmentName = e.Department != null ? e.Department.DepartmentName : "",
                    PositionId     = e.PositionId,
                    PositionName   = e.Position != null ? e.Position.PositionName : "",
                    Mobile         = e.Mobile,
                    Phone          = e.Phone,
                    Email          = e.Email,
                    Fax            = e.Fax,
                    Picture        = e.Picture
                })
                .ToListAsync();
        }

        // GET: api/employees/{employeeNo}
        [HttpGet("{employeeNo}")]
        public async Task<ActionResult<EmployeeResponseDto>> GetById(string employeeNo)
        {
            var e = await _context.Employees
                .Include(e => e.Department)
                .Include(e => e.Position)
                .FirstOrDefaultAsync(e => e.EmployeeNo == employeeNo);

            if (e == null)
                return NotFound(new { message = $"Employee {employeeNo} not found." });

            return new EmployeeResponseDto
            {
                EmployeeNo     = e.EmployeeNo,
                EmployeeName   = e.EmployeeName,
                Gender         = e.Gender,
                DepartmentId   = e.DepartmentId,
                DepartmentName = e.Department?.DepartmentName ?? "",
                PositionId     = e.PositionId,
                PositionName   = e.Position?.PositionName ?? "",
                Mobile         = e.Mobile,
                Phone          = e.Phone,
                Email          = e.Email,
                Fax            = e.Fax,
                Picture        = e.Picture
            };
        }

        // POST: api/employees
        [HttpPost]
        public async Task<ActionResult<EmployeeResponseDto>> Create(EmployeeRequestDto dto)
        {
            if (await _context.Employees.AnyAsync(e => e.EmployeeNo == dto.EmployeeNo))
                return Conflict(new { message = $"Employee No '{dto.EmployeeNo}' already exists." });

            var employee = new Employee
            {
                EmployeeNo   = dto.EmployeeNo,
                EmployeeName = dto.EmployeeName,
                Gender       = dto.Gender,
                DepartmentId = dto.DepartmentId,
                PositionId   = dto.PositionId,
                Mobile       = dto.Mobile,
                Phone        = dto.Phone,
                Email        = dto.Email,
                Fax          = dto.Fax,
                Picture      = dto.Picture
            };

            _context.Employees.Add(employee);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { employeeNo = employee.EmployeeNo },
                await GetById(employee.EmployeeNo));
        }

        // PUT: api/employees/{employeeNo}
        [HttpPut("{employeeNo}")]
        public async Task<IActionResult> Update(string employeeNo, EmployeeRequestDto dto)
        {
            var employee = await _context.Employees.FindAsync(employeeNo);
            if (employee == null)
                return NotFound(new { message = $"Employee {employeeNo} not found." });

            employee.EmployeeName = dto.EmployeeName;
            employee.Gender       = dto.Gender;
            employee.DepartmentId = dto.DepartmentId;
            employee.PositionId   = dto.PositionId;
            employee.Mobile       = dto.Mobile;
            employee.Phone        = dto.Phone;
            employee.Email        = dto.Email;
            employee.Fax          = dto.Fax;
            employee.Picture      = dto.Picture;

            await _context.SaveChangesAsync();
            return NoContent();
        }

        // DELETE: api/employees/{employeeNo}
        [HttpDelete("{employeeNo}")]
        public async Task<IActionResult> Delete(string employeeNo)
        {
            var employee = await _context.Employees.FindAsync(employeeNo);
            if (employee == null)
                return NotFound(new { message = $"Employee {employeeNo} not found." });

            _context.Employees.Remove(employee);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        // GET: api/employees/{employeeNo}/image
        [HttpGet("{employeeNo}/image")]
        public async Task<IActionResult> GetEmployeeImage(string employeeNo)
        {
            var client = _httpClientFactory.CreateClient();
            var url = $"https://apps.singersl.lk/tech/getemployeeimage.php?employee_no={employeeNo}";

            try
            {
                var response = await client.GetAsync(url);
                if (!response.IsSuccessStatusCode)
                    return StatusCode((int)response.StatusCode,
                        new { message = "Failed to fetch image from Singer API." });

                var content = await response.Content.ReadAsStringAsync();
                return Content(content, "application/json");
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error calling Singer image API.", error = ex.Message });
            }
        }
    }
}
