using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using UniversityApi.Data;
using UniversityApi.Dtos;
using UniversityApi.Models;

namespace UniversityApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StudentsController : ControllerBase
    {
        private readonly AppDbContext _db;
        public StudentsController(AppDbContext db) => _db = db;

        
        
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var all = await _db.Students.OrderBy(s => s.RollNo).ToListAsync();
            return Ok(all);
            
        }
        

       
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var st = await _db.Students.FindAsync(id);
            return st == null ? NotFound() : Ok(st);
        }

        
        [HttpGet("by-roll/{rollNo}")]
        public async Task<IActionResult> GetByRoll(string rollNo)
        {
            var st = await _db.Students.FirstOrDefaultAsync(s => s.RollNo == rollNo);
            return st == null ? NotFound() : Ok(st);
        }

      
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateStudentDto dto)
        {
            if (await _db.Students.AnyAsync(s => s.RollNo == dto.RollNo))
                return Conflict(new { message = "Roll number already exists." });

            var st = new Student
            {
                Name = dto.Name,
                RollNo = dto.RollNo,
                Class = dto.Class,
                Section = dto.Section,
                Email = dto.Email
            };

            _db.Students.Add(st);
            await _db.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = st.Id }, st);
        }

       
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateStudentDto dto)
        {
            var st = await _db.Students.FindAsync(id);
            if (st == null) return NotFound();

            st.Name = dto.Name;
            st.Class = dto.Class;
            st.Section = dto.Section;
            st.Email = dto.Email;

            await _db.SaveChangesAsync();
            return Ok(st);
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var st = await _db.Students.FindAsync(id);
            if (st == null) return NotFound();

            _db.Students.Remove(st);
            await _db.SaveChangesAsync();
            return NoContent();
            
        }
    }
}









