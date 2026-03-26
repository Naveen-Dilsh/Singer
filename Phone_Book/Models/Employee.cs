using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Phone_Book.Models
{
    public class Employee
    {
        [Key]
        [MaxLength(20)]
        public string EmployeeNo { get; set; } = string.Empty;

        [Required]
        [MaxLength(150)]
        public string EmployeeName { get; set; } = string.Empty;

        [MaxLength(10)]
        public string? Gender { get; set; }

        // Foreign Key — Department
        public int DepartmentId { get; set; }

        [ForeignKey("DepartmentId")]
        public Department? Department { get; set; }

        // Foreign Key — Position
        public int PositionId { get; set; }

        [ForeignKey("PositionId")]
        public Position? Position { get; set; }

        [MaxLength(20)]
        public string? Mobile { get; set; }

        [MaxLength(20)]
        public string? Phone { get; set; }

        [MaxLength(150)]
        [EmailAddress]
        public string? Email { get; set; }

        [MaxLength(20)]
        public string? Fax { get; set; }

        // Stores the image URL (fetched from Singer API)
        [MaxLength(500)]
        public string? Picture { get; set; }
    }
}
