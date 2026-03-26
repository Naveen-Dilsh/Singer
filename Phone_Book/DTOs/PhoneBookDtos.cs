namespace Phone_Book.DTOs
{
    // ─── Department ──────────────────────────────────────────────────────────

    // Used for POST / PUT requests
    public class DepartmentRequestDto
    {
        public string DepartmentName { get; set; } = string.Empty;
    }

    // Used for GET responses
    public class DepartmentResponseDto
    {
        public int DepartmentId { get; set; }
        public string DepartmentName { get; set; } = string.Empty;
    }

    // ─── Position ────────────────────────────────────────────────────────────

    public class PositionRequestDto
    {
        public string PositionName { get; set; } = string.Empty;
    }

    public class PositionResponseDto
    {
        public int PositionId { get; set; }
        public string PositionName { get; set; } = string.Empty;
    }

    // ─── Employee ────────────────────────────────────────────────────────────

    // Used for POST / PUT requests — only flat fields, no nested objects
    public class EmployeeRequestDto
    {
        public string EmployeeNo { get; set; } = string.Empty;
        public string EmployeeName { get; set; } = string.Empty;
        public string? Gender { get; set; }
        public int DepartmentId { get; set; }
        public int PositionId { get; set; }
        public string? Mobile { get; set; }
        public string? Phone { get; set; }
        public string? Email { get; set; }
        public string? Fax { get; set; }
        public string? Picture { get; set; }
    }

    // Used for GET responses — includes department & position names (not full objects)
    public class EmployeeResponseDto
    {
        public string EmployeeNo { get; set; } = string.Empty;
        public string EmployeeName { get; set; } = string.Empty;
        public string? Gender { get; set; }
        public int DepartmentId { get; set; }
        public string DepartmentName { get; set; } = string.Empty;
        public int PositionId { get; set; }
        public string PositionName { get; set; } = string.Empty;
        public string? Mobile { get; set; }
        public string? Phone { get; set; }
        public string? Email { get; set; }
        public string? Fax { get; set; }
        public string? Picture { get; set; }
    }
}
