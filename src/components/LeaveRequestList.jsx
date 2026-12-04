import { useMemo } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import SurveyForm from "./SurveyForm.jsx";
import RecordBrowser, { schemaColumn } from "./RecordBrowser.jsx";
import { byDateDesc, toPanelRecords } from "../utils/records.js";

export default function LeaveRequestList({ employee, panelSchema, labelSchema, onSelect }) {
  const requests = [...(employee.leaveRequests || [])].sort(byDateDesc("start_date"));
  const panelData = { leave_list: toPanelRecords(requests) };
  const columns = useMemo(() => [
    schemaColumn(labelSchema, "leave_type", "Leave type"),
    schemaColumn(labelSchema, "start_date", "Start date"),
    schemaColumn(labelSchema, "end_date", "End date"),
    schemaColumn(labelSchema, "status", "Status"),
    schemaColumn(labelSchema, "reason", "Reason")
  ], [labelSchema]);
  const records = useMemo(() => requests.map((request) => ({
    id: request.id,
    cells: {
      leave_type: request.leave_type,
      start_date: request.start_date,
      end_date: request.end_date,
      status: request.status,
      reason: request.reason || ""
    }
  })), [requests]);

  return (
    <Stack spacing={2}>
      {requests.length === 0 ? (
        <Typography variant="body2" color="text.secondary">No leave requests yet.</Typography>
      ) : (
        <RecordBrowser
          kind="matrix"
          records={records}
          columns={columns}
          pageSize={3}
          onOpen={onSelect ? (id) => onSelect(requests.find((request) => request.id === id)) : undefined}
          openTitle="Edit"
          hostId={`leave-grid-${employee.id}`}
        />
      )}
      {requests.length > 0 && panelSchema ? (
        <Box>
          <Typography variant="subtitle2" component="p" color="text.secondary" sx={{ mb: 1 }}>
            Leave collection from the leave-request dynamic panel. Saved requests are read-only here.
          </Typography>
          <SurveyForm
            schema={panelSchema}
            data={panelData}
            readOnly
            elementIdPrefix={`leave_${employee.id}_`}
            configure={(model) => { model.showTitle = false; }}
          />
        </Box>
      ) : null}
    </Stack>
  );
}
