using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace UniversityApi.Models
{
    public class Student
    {
        public int Id { get; set; }

        [Required, MaxLength(80)]
        public string Name { get; set; } = string.Empty;

        [Required, MaxLength(30)]
        public string RollNo { get; set; } = string.Empty;

        [MaxLength(30)] public string Class { get; set; } = string.Empty;
        [MaxLength(30)] public string Section { get; set; } = string.Empty;
        [EmailAddress, MaxLength(120)] public string? Email { get; set; }

        [ForeignKey("User")] public int? CreatedByUserId { get; set; }
        public User? User { get; set; }

        

    }
}
