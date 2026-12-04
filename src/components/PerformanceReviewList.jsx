import { useMemo } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import SurveyForm from "./SurveyForm.jsx";
import RecordBrowser, { schemaColumn } from "./RecordBrowser.jsx";
import { byDateDesc, ratingLabel, toPanelRecords } from "../utils/records.js";

export default function PerformanceReviewList({ employee, panelSchema, labelSchema }) {
  const reviews = [...(employee.reviews || [])].sort(byDateDesc("review_date"));
  const panelData = { review_list: toPanelRecords(reviews) };
  const columns = useMemo(() => [
    schemaColumn(labelSchema, "review_date", "Review date"),
    schemaColumn(labelSchema, "reviewer", "Reviewer"),
    { name: "rating", title: "Rating", cellType: "text", readOnly: true },
    schemaColumn(labelSchema, "strengths", "Strengths"),
    schemaColumn(labelSchema, "next_steps", "Next steps")
  ], [labelSchema]);
  const records = useMemo(() => reviews.map((review) => ({
    id: review.id,
    cells: {
      review_date: review.review_date,
      reviewer: review.reviewer,
      rating: ratingLabel(labelSchema, review.rating),
      strengths: review.strengths || "",
      next_steps: review.next_steps || ""
    }
  })), [reviews, labelSchema]);

  return (
    <Stack spacing={2}>
      {reviews.length === 0 ? (
        <Typography variant="body2" color="text.secondary">No performance reviews yet.</Typography>
      ) : (
        <RecordBrowser
          kind="matrix"
          records={records}
          columns={columns}
          pageSize={3}
          hostId={`review-grid-${employee.id}`}
        />
      )}
      {reviews.length > 0 && panelSchema ? (
        <Box>
          <Typography variant="subtitle2" component="p" color="text.secondary" sx={{ mb: 1 }}>
            Review collection from the performance-review dynamic panel. Historical rows are read-only.
          </Typography>
          <SurveyForm
            schema={panelSchema}
            data={panelData}
            readOnly
            elementIdPrefix={`reviews_${employee.id}_`}
            configure={(model) => { model.showTitle = false; }}
          />
        </Box>
      ) : null}
    </Stack>
  );
}
