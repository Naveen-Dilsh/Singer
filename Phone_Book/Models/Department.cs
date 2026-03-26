using System.ComponentModel.DataAnnotations;

namespace Phone_Book.Models
{
    public class Department
    {
        [Key]
        public int DepartmentId { get; set; }

        [Required]
        [MaxLength(100)]
        public string DepartmentName { get; set; } = string.Empty;

        // Navigation
        public ICollection<Employee> Employees { get; set; } = new List<Employee>();
    }
}
