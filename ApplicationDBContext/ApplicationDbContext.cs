using AjaxCrud.Models;
using Microsoft.EntityFrameworkCore;

namespace AjaxCrud.ApplicationDBContext
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options):base(options)
        {
            
        }
        public DbSet<EmployeeModel> Employess {  get; set; }

        //this is for testing
        //This code develop by Manish
        //this code develop by mukesh1
    }
}
