import { useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router-dom";
import { useApp } from "../app/AppContext.jsx";
import { byDateDesc, choiceLabel, formatMoney, toPanelRecords } from "../utils/records.js";
import EmployeeSummary from "./EmployeeSummary.jsx";
import RecordBrowser from "./RecordBrowser.jsx";
import SalaryForm from "./SalaryForm.jsx";
import SurveyForm from "./SurveyForm.jsx";

function Detail({ label, value }) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "180px 1fr" }, gap: 0.5, py: 1 }}>
      <Typography variant="body2" color="text.secondary">{label}</Typography>
      <Typography variant="body2">{value || "—"}</Typography>
    </Box>
  );
}

const PAYMENT_COLUMNS = [
  { name: "pay_date", title: "Pay date", cellType: "text", inputType: "date", readOnly: true },
  { name: "amount", title: "Amount", cellType: "text", readOnly: true }
];

function Section({ title, children }) {
  return (
    <Paper sx={{ p: { xs: 2, md: 3 } }}>
      <Typography variant="h6" sx={{ mb: 1.5 }}>{title}</Typography>
      {children}
    </Paper>
  );
}

export default function PayrollPage() {
  const { currentUser, selectedEmployee, schemas } = useApp();
  const [salaryOpen, setSalaryOpen] = useState(false);
  const isEmployee = currentUser?.role === "employee";

  if (!selectedEmployee) {
    return (
      <Paper sx={{ p: { xs: 2, md: 3 } }}>
        <Typography variant="h5" sx={{ mb: 1.5 }}>No employee selected</Typography>
        <Button component={RouterLink} to="/manage" variant="contained">Manage Employees</Button>
      </Paper>
    );
  }

  const employee = selectedEmployee;
  const labelSchema = schemas.editEmployee;
  const salary = employee.salary;
  const payments = [...(employee.payments || [])].sort(byDateDesc("pay_date"));
  const panelData = { payment_list: toPanelRecords(payments) };

  return (
    <Stack spacing={3}>
      <Button component={RouterLink} to="/payroll" startIcon={<ArrowBackIcon />} sx={{ alignSelf: "flex-start" }}>
        Payroll
      </Button>
      <Paper sx={{ p: { xs: 2, md: 3 } }}>
        <EmployeeSummary employee={employee} labelSchema={labelSchema} />
        {isEmployee ? null : (
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mt: 2 }}>
            <Button type="button" variant="contained" onClick={() => setSalaryOpen(true)}>Edit Salary</Button>
          </Stack>
        )}
      </Paper>
      <Section title="Salary">
        <Detail label="Salary" value={salary ? formatMoney(salary.amount, salary.currency) : "Not set"} />
        <Detail label="Currency" value={salary?.currency} />
        <Detail
          label="Payment frequency"
          value={choiceLabel(schemas.editSalary, "pay_frequency", salary?.pay_frequency, salary)}
        />
      </Section>
      <Section title="Payment History">
        {payments.length === 0 ? (
          <Typography variant="body2" color="text.secondary">No payments yet.</Typography>
        ) : (
          <Stack spacing={2}>
            <RecordBrowser
              kind="matrix"
              records={payments.map((payment) => ({
                id: payment.id,
                cells: {
                  pay_date: payment.pay_date,
                  amount: formatMoney(payment.amount, salary?.currency)
                }
              }))}
              columns={PAYMENT_COLUMNS}
              hostId={`payment-grid-${employee.id}`}
            />
            <Box>
              <Typography variant="subtitle2" component="p" color="text.secondary" sx={{ mb: 1 }}>
                Payment history from the payroll dynamic panel. Saved payments are read-only here.
              </Typography>
              <SurveyForm
                schema={schemas.paymentPanel}
                data={panelData}
                readOnly
                elementIdPrefix={`payments_${employee.id}_`}
                configure={(model) => { model.showTitle = false; }}
              />
            </Box>
          </Stack>
        )}
      </Section>
      {isEmployee ? null : <SalaryForm open={salaryOpen} onClose={() => setSalaryOpen(false)} />}
    </Stack>
  );
}
