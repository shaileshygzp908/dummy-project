using System.ComponentModel.DataAnnotations;

namespace AjaxCrud.Models
{
    public class EmployeeModel
    {
        [Required]
        public int Id { get; set; }
        [Required(ErrorMessage ="Name is Reuuired")]
        public string UserName { get; set; }
        [Required(ErrorMessage ="Email is required")]
        public string Email { get; set; }
        public string Password { get; set; }
    }
}
