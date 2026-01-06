using Microsoft.EntityFrameworkCore;
using UniversityApi.Models;

namespace UniversityApi.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users => Set<User>();
        public DbSet<Student> Students => Set<Student>();

       


        protected override void OnModelCreating(ModelBuilder b)
        {
           
            b.Entity<User>().HasIndex(x => x.Email).IsUnique();
            b.Entity<Student>().HasIndex(x => x.RollNo).IsUnique();
        }




    }
}


