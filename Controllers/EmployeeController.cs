
using AjaxCrud.ApplicationDBContext;
using AjaxCrud.Models;
using Microsoft.AspNetCore.Mvc;

namespace AjaxCrud.Controllers
{
    public class EmployeeController : Controller
    {
        private readonly ApplicationDbContext context;
        public EmployeeController(ApplicationDbContext context)
        {
            this.context = context;
        }
        public IActionResult Index()
        {
            return View();
        }
        [HttpGet]
        public JsonResult GetEmployee()
        {
            var data = context.Employess.ToList();
            return new JsonResult(data);
        }
        [HttpPost]
        public JsonResult AddEmployee(EmployeeModel employee)
        {
            var emp = new EmployeeModel()
            {
                UserName = employee.UserName,
                Email = employee.Email,
                Password = employee.Password,

            };
            context.Employess.Add(emp);
            context.SaveChanges();
            return new JsonResult("data saved SuccessFully");


        }
        public JsonResult DeleteEmployee(int id)
        {
            var data = context.Employess.Where(e => e.Id == id).SingleOrDefault();
            context.Employess.Remove(data);
            context.SaveChanges();
            return new JsonResult("Data deleted Succssfully");
        }
        public JsonResult EditEmployee(int id)
        {
            var data = context.Employess.Where(e => e.Id == id).SingleOrDefault();
            return new JsonResult(data);

        }
        [HttpPost]
        public JsonResult UpdateEmployee(EmployeeModel employee)
        {
            context.Employess.Update(employee);
            context.SaveChanges();
            return new JsonResult("data updated");

        }

    }
}