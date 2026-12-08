import { useMemo } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useApp } from "../app/AppContext.jsx";
import { formatMoney, fullName } from "../utils/records.js";
import RecordBrowser, { schemaColumn } from "./RecordBrowser.jsx";

const SEARCH_FIELDS = ["name", "employee_id", "department"];

export default function PayrollDirectory() {
  const { employees, schemas, openPayroll, currentUser } = useApp();
  const ownRecord = currentUser?.role === "employee";
  const visible = ownRecord
    ? employees.filter((employee) => employee.id === currentUser.employeeId)
    : employees;
  const columns = useMemo(() => [
    { name: "name", title: "Employee", cellType: "text", readOnly: true, width: "22%" },
    { name: "employee_id", title: "Employee ID", cellType: "text", readOnly: true, width: "16%" },
    schemaColumn(schemas.editEmployee, "department", "Department", { width: "18%" }),
    { name: "salary", title: "Salary", cellType: "text", readOnly: true, width: "18%" },
    schemaColumn(schemas.editSalary, "pay_frequency", "Frequency", { width: "16%" })
  ], [schemas.editEmployee, schemas.editSalary]);
  const records = useMemo(() => visible.map((employee) => {
    const salary = employee.salary;
    return {
      id: employee.id,
      cells: {
        name: fullName(employee),
        employee_id: employee.employee_id,
        department: employee.department,
        salary: salary ? formatMoney(salary.amount, salary.currency) : "Not set",
        pay_frequency: salary?.pay_frequency || ""
      }
    };
  }), [visible]);

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h4" sx={{ mb: 1.5 }}>Payroll</Typography>
        <Typography variant="body2" color="text.secondary">
          {ownRecord
            ? "Your salary and payment history."
            : "Salaries for every employee. Open a row to see payment history and edit that salary."}
        </Typography>
      </div>
      <RecordBrowser
        kind="matrix"
        records={records}
        columns={columns}
        searchFields={SEARCH_FIELDS}
        pageSize={10}
        onOpen={openPayroll}
        hostId="payroll-directory"
      />
    </Stack>
  );
}
