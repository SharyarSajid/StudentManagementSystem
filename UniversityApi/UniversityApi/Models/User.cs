using System.ComponentModel.DataAnnotations;

namespace UniversityApi.Models
{
    public class User
    {
        public int Id { get; set; }

        [Required, MaxLength(80)]
        public string Name { get; set; } = string.Empty;

        [Required, EmailAddress, MaxLength(120)]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string PasswordHash { get; set; } = string.Empty;

        [Required]
        public Role Role { get; set; }

        [MaxLength(30)] public string? RollNo { get; set; }
        [MaxLength(30)] public string? Class { get; set; }
        [MaxLength(30)] public string? Section { get; set; }
    }
}

