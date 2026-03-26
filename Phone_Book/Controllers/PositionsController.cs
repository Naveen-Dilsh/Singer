using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Phone_Book.Data;
using Phone_Book.DTOs;
using Phone_Book.Models;

namespace Phone_Book.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PositionsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PositionsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/positions
        [HttpGet]
        public async Task<ActionResult<IEnumerable<PositionResponseDto>>> GetAll()
        {
            return await _context.Positions
                .Select(p => new PositionResponseDto
                {
                    PositionId = p.PositionId,
                    PositionName = p.PositionName
                })
                .ToListAsync();
        }

        // GET: api/positions/5
        [HttpGet("{id}")]
        public async Task<ActionResult<PositionResponseDto>> GetById(int id)
        {
            var p = await _context.Positions.FindAsync(id);
            if (p == null)
                return NotFound(new { message = $"Position {id} not found." });

            return new PositionResponseDto
            {
                PositionId = p.PositionId,
                PositionName = p.PositionName
            };
        }

        // POST: api/positions
        [HttpPost]
        public async Task<ActionResult<PositionResponseDto>> Create(PositionRequestDto dto)
        {
            var position = new Position { PositionName = dto.PositionName };
            _context.Positions.Add(position);
            await _context.SaveChangesAsync();

            var response = new PositionResponseDto
            {
                PositionId = position.PositionId,
                PositionName = position.PositionName
            };
            return CreatedAtAction(nameof(GetById), new { id = position.PositionId }, response);
        }

        // PUT: api/positions/5
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, PositionRequestDto dto)
        {
            var position = await _context.Positions.FindAsync(id);
            if (position == null)
                return NotFound(new { message = $"Position {id} not found." });

            position.PositionName = dto.PositionName;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        // DELETE: api/positions/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var position = await _context.Positions.FindAsync(id);
            if (position == null)
                return NotFound(new { message = $"Position {id} not found." });

            _context.Positions.Remove(position);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
