import { useMemo } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useApp } from "../app/AppContext.jsx";
import { choiceLabel, fullName } from "../utils/records.js";
import RecordBrowser, { schemaColumn } from "./RecordBrowser.jsx";

const SEARCH_FIELDS = ["name", "employee_id", "benefits"];
const FILTER_FIELDS = [{ name: "department", title: "Department" }];

function benefitSummary(employee, schema) {
  const benefits = employee.benefits || [];
  if (benefits.length === 0) return "None";
  return benefits
    .map((benefit) => choiceLabel(schema, "benefit_type", benefit.benefit_type, benefit))
    .join(", ");
}

export default function BenefitsDirectory() {
  const { employees, schemas, openBenefits, currentUser } = useApp();
  const ownRecord = currentUser?.role === "employee";
  const visible = ownRecord
    ? employees.filter((employee) => employee.id === currentUser.employeeId)
    : employees;
  const columns = useMemo(() => [
    { name: "name", title: "Employee", cellType: "text", readOnly: true, width: "24%" },
    { name: "employee_id", title: "Employee ID", cellType: "text", readOnly: true, width: "16%" },
    schemaColumn(schemas.editEmployee, "department", "Department", { width: "18%" }),
    { name: "benefits", title: "Benefits", cellType: "text", readOnly: true, width: "32%" }
  ], [schemas.editEmployee]);
  const records = useMemo(() => visible.map((employee) => ({
    id: employee.id,
    cells: {
      name: fullName(employee),
      employee_id: employee.employee_id,
      department: employee.department,
      benefits: benefitSummary(employee, schemas.addBenefit)
    }
  })), [visible, schemas.addBenefit]);

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h4" sx={{ mb: 1.5 }}>Benefits</Typography>
        <Typography variant="body2" color="text.secondary">
          {ownRecord
            ? "Your benefit enrollments."
            : "Benefit enrollments for every employee. Open a row to review or change that employee's benefits."}
        </Typography>
      </div>
      <RecordBrowser
        kind="matrix"
        records={records}
        columns={columns}
        searchFields={SEARCH_FIELDS}
        filterFields={FILTER_FIELDS}
        pageSize={10}
        onOpen={openBenefits}
        hostId="benefits-directory"
      />
    </Stack>
  );
}
