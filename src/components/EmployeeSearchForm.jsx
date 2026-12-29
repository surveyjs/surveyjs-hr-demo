import { useMemo } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useApp } from "../app/AppContext.jsx";
import { formatPhone } from "../utils/records.js";
import RecordBrowser, { schemaQuestion } from "./RecordBrowser.jsx";

const SEARCH_FIELDS = ["first_name", "last_name", "employee_id", "phone_digits", "phone_number"];
const FILTER_FIELDS = [
  { name: "department", title: "Department" },
  { name: "job_title", title: "Job title" },
  { name: "date_of_birth", title: "Date of birth", showInQuickFilters: false }
];

export default function EmployeeSearchForm() {
  const { schemas, employees, openProfile } = useApp();
  const panelElements = useMemo(() => [
    { type: "text", name: "first_name", title: "First name", readOnly: true },
    { type: "text", name: "last_name", title: "Last name", readOnly: true, startWithNewLine: false },
    schemaQuestion(schemas.editEmployee, "job_title", "Job title"),
    { type: "text", name: "date_of_birth", title: "Date of birth", inputType: "date", readOnly: true, startWithNewLine: false },
    { type: "text", name: "employee_id", title: "Employee ID", readOnly: true },
    schemaQuestion(schemas.editEmployee, "department", "Department", { startWithNewLine: false }),
    { type: "text", name: "phone_number", title: "Phone", readOnly: true },
    { type: "text", name: "phone_digits", title: "Phone", visible: false }
  ], [schemas.editEmployee]);
  const records = useMemo(() => employees.map((employee) => {
    const formattedPhone = formatPhone(employee.phone_number);
    const phone = formattedPhone === "—" ? "" : formattedPhone;
    return {
      id: employee.id,
      panel: {
        id: employee.id,
        first_name: employee.first_name || "",
        last_name: employee.last_name || "",
        job_title: employee.job_title,
        date_of_birth: employee.date_of_birth,
        employee_id: employee.employee_id,
        department: employee.department,
        phone_number: phone,
        phone_digits: phone.replace(/\D/g, "")
      }
    };
  }), [employees]);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" sx={{ mb: 1.5 }}>Manage Employees</Typography>
        <Typography variant="body2" color="text.secondary">
          Search by name, employee ID, or phone. Filter by department, job title, or date of birth.
        </Typography>
      </Box>
      <RecordBrowser
        kind="panel"
        records={records}
        panelElements={panelElements}
        templateTitle="{panel.first_name} {panel.last_name}"
        pageSize={10}
        searchFields={SEARCH_FIELDS}
        searchPlaceholder="Search by First name, Last name, Employee ID, or Phone"
        filterFields={FILTER_FIELDS}
        onOpen={openProfile}
        openTitle="Open Profile"
        hostId="employee-directory"
      />
    </Stack>
  );
}
