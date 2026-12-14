using EmployeeApi.Data;
using EmployeeApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EmployeeApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EmployeesController : ControllerBase
{
    private readonly AppDbContext _db;

    public EmployeesController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Employee>>> GetAll([FromQuery] string? search)
    {
        var query = _db.Employees.AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var s = search.Trim().ToLower();
            query = query.Where(e =>
                e.Name.ToLower().Contains(s) ||
                e.Email.ToLower().Contains(s) ||
                e.Department.ToLower().Contains(s));
        }

        return await query.OrderBy(e => e.Id).ToListAsync();
    }

    // READ ONE  ->  GET /api/employees/5
    [HttpGet("{id:int}")]
    public async Task<ActionResult<Employee>> GetById(int id)
    {
        var employee = await _db.Employees.FindAsync(id);
        if (employee == null) return NotFound(new { message = $"Employee {id} not found" });
        return employee;
    }

    [HttpPost]
    public async Task<ActionResult<Employee>> Create(Employee employee)
    {
        if (await _db.Employees.AnyAsync(e => e.Email == employee.Email))
            return Conflict(new { message = "An employee with this email already exists" });

        employee.Id = 0;
        _db.Employees.Add(employee);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = employee.Id }, employee);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, Employee input)
    {
        var employee = await _db.Employees.FindAsync(id);
        if (employee == null) return NotFound(new { message = $"Employee {id} not found" });

        if (await _db.Employees.AnyAsync(e => e.Email == input.Email && e.Id != id))
            return Conflict(new { message = "An employee with this email already exists" });

        employee.Name = input.Name;
        employee.Email = input.Email;
        employee.Department = input.Department;
        employee.Salary = input.Salary;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var employee = await _db.Employees.FindAsync(id);
        if (employee == null) return NotFound(new { message = $"Employee {id} not found" });

        _db.Employees.Remove(employee);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
