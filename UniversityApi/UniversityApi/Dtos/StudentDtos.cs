namespace UniversityApi.Dtos
{
    public record CreateStudentDto(string Name, string RollNo, string Class, string Section, string? Email);
    public record UpdateStudentDto(string Name, string Class, string Section, string? Email);

}
