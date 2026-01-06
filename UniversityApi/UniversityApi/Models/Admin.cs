/*using System.ComponentModel.DataAnnotations;

namespace UniversityApi.Models
{
    public class Admin
    {
        public int Id { get; set; }

        [Required, MaxLength(80)]
        public string Name { get; set; } = string.Empty;

        [Required, EmailAddress, MaxLength(120)]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string PasswordHash { get; set; } = string.Empty;

        [Phone, MaxLength(20)]
        public string? Phone { get; set; }

        [MaxLength(150)]
        public string? Department { get; set; }

        [MaxLength(50)]
        public string? Designation { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}
*/