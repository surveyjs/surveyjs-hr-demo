import { useRef } from "react";
import Typography from "@mui/material/Typography";
import SurveyForm from "./SurveyForm.jsx";
import { byDateDesc, toPanelRecords } from "../utils/records.js";

export default function LeaveRequestList({ employee, panelSchema, onSelect }) {
  const requests = [...(employee.leaveRequests || [])].sort(byDateDesc("start_date"));
  const panelData = { leave_list: toPanelRecords(requests) };
  const onSelectRef = useRef(onSelect);
  const requestsRef = useRef(requests);
  onSelectRef.current = onSelect;
  requestsRef.current = requests;

  if (requests.length === 0) {
    return <Typography variant="body2" color="text.secondary">No leave requests yet.</Typography>;
  }
  if (!panelSchema) return null;

  return (
    <SurveyForm
      schema={panelSchema}
      data={panelData}
      readOnly
      elementIdPrefix={`leave_${employee.id}_`}
      hostId={`leave-grid-${employee.id}`}
      configure={(model) => {
        model.showTitle = false;
        model.onGetPanelTitleActions.add((_, options) => {
          if (!onSelectRef.current || options.panel?.parentQuestion?.name !== "leave_list") return;
          const index = options.panel.parentQuestion.panels.indexOf(options.panel);
          const request = requestsRef.current[index];
          if (!request) return;
          options.actions.push({
            id: "edit-leave",
            title: "Edit",
            showTitle: true,
            appearance: { style: "brand", mode: "primary", size: "small" },
            action: () => onSelectRef.current(request)
          });
        });
      }}
    />
  );
}
