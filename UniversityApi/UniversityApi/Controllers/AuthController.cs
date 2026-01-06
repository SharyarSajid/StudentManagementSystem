using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using UniversityApi.Data;
using UniversityApi.Dtos;
using UniversityApi.Models;

namespace UniversityApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _db;

        public AuthController(AppDbContext db) { _db = db; }

        [HttpPost("signup")]
        public async Task<IActionResult> Signup([FromBody] SignupDto dto)
        {
            var email = dto.Email.Trim().ToLower();

            if (await _db.Users.AnyAsync(u => u.Email == email))
                return Conflict(new { message = "Email already exists." });

            var user = new User
            {
                Name = dto.Name.Trim(),
                Email = email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
                Role = dto.Role,
                RollNo = dto.RollNo,
                Class = dto.Class,
                Section = dto.Section
            };

            _db.Users.Add(user);
            await _db.SaveChangesAsync();

            if (user.Role == Role.Student && !string.IsNullOrWhiteSpace(user.RollNo))
            {
                var st = new Student
                {
                    Name = user.Name,
                    RollNo = user.RollNo!,
                    Class = user.Class ?? string.Empty,
                    Section = user.Section ?? string.Empty,
                    Email = user.Email,
                    CreatedByUserId = user.Id
                };
                _db.Students.Add(st);
                await _db.SaveChangesAsync();
            }

            return Ok(new
            {
                user.Id,
                user.Name,
                user.Email,
                role = user.Role.ToString(),
                user.RollNo,
                user.Class,
                user.Section
            });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto dto)
        {
            var email = dto.Email.Trim().ToLower();
            var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == email);

            if (user == null || !BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
                return Unauthorized(new { message = "Invalid credentials." });

            
            return Ok(new
            {
                user.Id,
                user.Name,
                user.Email,
                role = user.Role.ToString(),
                user.RollNo,
                user.Class,
                user.Section
            });
        }
    }
}

