/*
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using UniversityApi.Data;
using UniversityApi.Dtos;
using UniversityApi.Models;

namespace UniversityApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AttendanceController : ControllerBase
    {
        private readonly AppDbContext _db;
        public AttendanceController(AppDbContext db) { _db = db; }

        // GET: api/attendance/by-date?date=2025-10-08
        [HttpGet("by-date")]
        public async Task<IActionResult> GetByDate([FromQuery] DateOnly date)
        {
            var data = await _db.Attendances
                .Where(a => a.Date == date)
                .Include(a => a.Student)
                .OrderBy(a => a.Student!.RollNo)
                .ToListAsync();

            return Ok(data.Select(a => new {
                a.Id,
                a.StudentId,
                a.Date,
                a.Status,
                a.Remarks,
                student = new { a.Student!.Id, a.Student.RollNo, a.Student.Name }
            }));
        }

        // POST: api/attendance/upsert  (create or update one record)
        [HttpPost("upsert")]
        public async Task<IActionResult> Upsert([FromBody] UpsertAttendanceDto dto)
        {
            var existing = await _db.Attendances
                .FirstOrDefaultAsync(a => a.StudentId == dto.StudentId && a.Date == dto.Date);

            if (existing == null)
            {
                var att = new Attendance
                {
                    StudentId = dto.StudentId,
                    Date = dto.Date,
                    Status = dto.Status,
                    Remarks = dto.Remarks
                };
                _db.Attendances.Add(att);
            }
            else
            {
                existing.Status = dto.Status;
                existing.Remarks = dto.Remarks;
            }

            await _db.SaveChangesAsync();
            return Ok(new { message = "Saved" });
        }

        // POST: api/attendance/bulk-upsert
        // body: [{ studentId, date, status, remarks? }, ...]
        [HttpPost("bulk-upsert")]
        public async Task<IActionResult> BulkUpsert([FromBody] List<UpsertAttendanceDto> items)
        {
            if (items.Count == 0) return BadRequest(new { message = "No items." });

            var date = items.First().Date;
            var ids = items.Select(i => i.StudentId).Distinct().ToList();

            var existing = await _db.Attendances
                .Where(a => a.Date == date && ids.Contains(a.StudentId))
                .ToListAsync();

            foreach (var i in items)
            {
                var ex = existing.FirstOrDefault(a => a.StudentId == i.StudentId && a.Date == i.Date);
                if (ex == null)
                {
                    _db.Attendances.Add(new Attendance
                    {
                        StudentId = i.StudentId,
                        Date = i.Date,
                        Status = i.Status,
                        Remarks = i.Remarks
                    });
                }
                else
                {
                    ex.Status = i.Status;
                    ex.Remarks = i.Remarks;
                }
            }

            await _db.SaveChangesAsync();
            return Ok(new { message = "Saved" });
        }
    }
}


*/



//using Microsoft.AspNetCore.Mvc;
//using Microsoft.EntityFrameworkCore;
//using UniversityApi.Data;
//using UniversityApi.Dtos;
//using UniversityApi.Models;

//namespace UniversityApi.Controllers
//{
//    [ApiController]
//    [Route("api/[controller]")] // => /api/attendance
//    public class AttendanceController : ControllerBase
//    {
//        private readonly AppDbContext _db;
//        public AttendanceController(AppDbContext db) { _db = db; }

//        // GET: /api/attendance/by-date?date=2025-10-08
//        [HttpGet("by-date")]
//        public async Task<IActionResult> GetByDate([FromQuery] DateOnly date)
//        {
//            var data = await _db.Attendances
//                .Where(a => a.Date == date)
//                .Include(a => a.Student)
//                .OrderBy(a => a.Student!.RollNo)
//                .ToListAsync();

//            var shaped = data.Select(a => new
//            {
//                a.Id,
//                a.StudentId,
//                a.Date,
//                a.Status,
//                a.Remarks,
//                student = new { a.Student!.Id, a.Student.RollNo, a.Student.Name }
//            });

//            return Ok(shaped);
//        }

//        // POST: /api/attendance/upsert   (create or update one)
//        [HttpPost("upsert")]
//        public async Task<IActionResult> Upsert([FromBody] UpsertAttendanceDto dto)
//        {
//            var existing = await _db.Attendances
//                .FirstOrDefaultAsync(a => a.StudentId == dto.StudentId && a.Date == dto.Date);

//            if (existing == null)
//            {
//                _db.Attendances.Add(new Attendance
//                {
//                    StudentId = dto.StudentId,
//                    Date = dto.Date,
//                    Status = dto.Status,
//                    Remarks = dto.Remarks
//                });
//            }
//            else
//            {
//                existing.Status = dto.Status;
//                existing.Remarks = dto.Remarks;
//            }

//            await _db.SaveChangesAsync();
//            return Ok(new { message = "Saved" });
//        }

//        // POST: /api/attendance/bulk-upsert   (array of items)
//        [HttpPost("bulk-upsert")]
//        public async Task<IActionResult> BulkUpsert([FromBody] List<UpsertAttendanceDto> items)
//        {
//            if (items == null || items.Count == 0)
//                return BadRequest(new { message = "No items." });

//            var date = items.First().Date;
//            var ids = items.Select(i => i.StudentId).Distinct().ToList();

//            var existing = await _db.Attendances
//                .Where(a => a.Date == date && ids.Contains(a.StudentId))
//                .ToListAsync();

//            foreach (var i in items)
//            {
//                var ex = existing.FirstOrDefault(a => a.StudentId == i.StudentId && a.Date == i.Date);
//                if (ex == null)
//                {
//                    _db.Attendances.Add(new Attendance
//                    {
//                        StudentId = i.StudentId,
//                        Date = i.Date,
//                        Status = i.Status,
//                        Remarks = i.Remarks
//                    });
//                }
//                else
//                {
//                    ex.Status = i.Status;
//                    ex.Remarks = i.Remarks;
//                }
//            }

//            await _db.SaveChangesAsync();
//            return Ok(new { message = "Saved" });
//        }
//    }
//}
