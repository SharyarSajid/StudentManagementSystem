using UniversityApi.Models;

namespace UniversityApi.Dtos
{
    public record SignupDto(string Name, string Email, string Password, Role Role, string? RollNo, string? Class, string? Section);
    public record LoginDto(string Email, string Password);

}
