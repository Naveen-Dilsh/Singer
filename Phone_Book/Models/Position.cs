using System.ComponentModel.DataAnnotations;

namespace Phone_Book.Models
{
    public class Position
    {
        [Key]
        public int PositionId { get; set; }

        [Required]
        [MaxLength(100)]
        public string PositionName { get; set; } = string.Empty;

        // Navigation
        public ICollection<Employee> Employees { get; set; } = new List<Employee>();
    }
}
