import Typography from "@mui/material/Typography";
import SurveyForm from "./SurveyForm.jsx";
import { byDateDesc, toPanelRecords } from "../utils/records.js";

export default function PerformanceReviewList({ employee, panelSchema }) {
  const reviews = [...(employee.reviews || [])].sort(byDateDesc("review_date"));
  const panelData = { review_list: toPanelRecords(reviews) };

  if (reviews.length === 0) {
    return <Typography variant="body2" color="text.secondary">No performance reviews yet.</Typography>;
  }
  if (!panelSchema) return null;

  return (
    <SurveyForm
      schema={panelSchema}
      data={panelData}
      readOnly
      elementIdPrefix={`reviews_${employee.id}_`}
      hostId={`review-grid-${employee.id}`}
      configure={(model) => { model.showTitle = false; }}
    />
  );
}
