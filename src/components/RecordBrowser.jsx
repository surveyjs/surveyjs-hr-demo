import { useEffect, useMemo, useRef } from "react";
import Paper from "@mui/material/Paper";
import { Model } from "survey-core";
import { Survey } from "survey-react-ui";
import SurveyOutlineLabel from "./SurveyOutlineLabel";
import { findQuestion, formatMoney } from "../utils/records.js";

const PAGE_SIZE = 3;

function columnFromSchema(schema, name, title, extra = {}) {
  const question = findQuestion(schema, name);
  const column = {
    name,
    title: title || question?.title || name,
    readOnly: true,
    cellType: Array.isArray(question?.choices) ? "dropdown" : "text",
    ...extra
  };
  if (column.cellType === "dropdown") {
    column.choices = question.choices;
    if (question.showOtherItem) {
      column.showOtherItem = true;
      column.otherText = question.otherText || "Other";
    }
  }
  if (!extra.inputType && question?.inputType) column.inputType = question.inputType;
  return column;
}

function filterElement(searchFields, fields, searchPlaceholder) {
  return {
    type: "filter",
    name: "recordFilter",
    titleLocation: "hidden",
    targetQuestion: "records",
    showPresets: false,
    showSearchBar: true,
    showQuickFilters: true,
    showAllFiltersButton: true,
    searchFields,
    ...(searchPlaceholder ? { searchPlaceholder } : {}),
    ...(fields ? { fields } : {})
  };
}

function buildSchema({ kind, columns, panelElements, templateTitle, searchFields, searchPlaceholder, filterFields, pageSize }) {
  const record = kind === "panel"
    ? {
      type: "paneldynamic",
      name: "records",
      titleLocation: "hidden",
      allowAddPanel: false,
      allowRemovePanel: false,
      allowSort: true,
      panelsState: "collapsed",
      pageSize,
      templateTitle,
      templateElements: [
        { type: "text", name: "id", title: "Id", visible: false },
        ...panelElements
      ]
    }
    : {
      type: "matrixdropdown",
      name: "records",
      titleLocation: "hidden",
      cellType: "text",
      readOnly: true,
      readOnlyMode: "view",
      allowSort: true,
      pageSize,
      columns
    };
  return {
    showTitle: false,
    showNavigationButtons: "none",
    pages: [{
      name: "recordsPage",
      elements: [
        ...(searchFields?.length ? [filterElement(searchFields, filterFields, searchPlaceholder)] : []),
        record
      ]
    }]
  };
}

function sameJson(left, right) {
  return JSON.stringify(left ?? null) === JSON.stringify(right ?? null);
}

function applyRecords(question, kind, records) {
  if (kind === "panel") {
    const value = records.map((record) => record.panel);
    if (!sameJson(question.value, value)) question.value = value;
    return;
  }
  const rowIds = records.map((record) => record.id);
  const currentIds = (question.rows || []).map((row) => (typeof row === "string" ? row : row.value));
  if (!sameJson(currentIds, rowIds)) question.rows = rowIds;
  const value = {};
  records.forEach((record) => {
    value[record.id] = record.cells;
  });
  if (!sameJson(question.value, value)) question.value = value;
}

export function schemaColumn(schema, name, title, extra) {
  return columnFromSchema(schema, name, title, extra);
}

export function schemaQuestion(schema, name, title, extra = {}) {
  const column = columnFromSchema(schema, name, title, extra);
  const question = {
    type: column.cellType,
    name: column.name,
    title: column.title,
    readOnly: true
  };
  if (column.choices) question.choices = column.choices;
  if (column.showOtherItem) {
    question.showOtherItem = true;
    question.otherText = column.otherText;
  }
  if (column.inputType) question.inputType = column.inputType;
  if (extra.startWithNewLine === false) question.startWithNewLine = false;
  return question;
}

function openRecordAction(title, run) {
  return {
    id: "open-record",
    title,
    location: "end",
    showTitle: true,
    appearance: title === "Edit"
      ? { style: "brand", mode: "primary", size: "small" }
      : undefined,
    action: run
  };
}

export default function RecordBrowser({
  kind,
  records,
  columns,
  panelElements,
  templateTitle,
  searchFields,
  searchPlaceholder,
  filterFields,
  pageSize = PAGE_SIZE,
  onOpen,
  openTitle = "Open",
  hostId
}) {
  const onOpenRef = useRef(onOpen);
  const openTitleRef = useRef(openTitle);
  onOpenRef.current = onOpen;
  openTitleRef.current = openTitle;

  const schema = useMemo(
    () => buildSchema({ kind, columns, panelElements, templateTitle, searchFields, searchPlaceholder, filterFields, pageSize }),
    [kind, columns, panelElements, templateTitle, searchFields, searchPlaceholder, filterFields, pageSize]
  );
  const schemaKey = JSON.stringify(schema);

  const survey = useMemo(() => {
    const model = new Model(schema);
    model.showTitle = false;
    model.showCompleteButton = false;
    model.autoFocusFirstQuestion = false;
    model.onGetQuestionDisplayValue.add((_, options) => {
      if (options.question.name !== "salary") return;
      const amount = options.question.value;
      if (amount == null || amount === "") {
        options.displayValue = "Not set";
        return;
      }
      const matrix = model.getQuestionByName("records");
      const rowName = options.question.data?.rowName;
      const currency = rowName && matrix?.value?.[rowName]?.currency;
      options.displayValue = formatMoney(amount, currency || "USD");
    });
    model.onGetMatrixRowActions.add((_, options) => {
      if (!onOpenRef.current || options.question.name !== "records") return;
      options.actions.push(openRecordAction(openTitleRef.current, () => onOpenRef.current(options.row.rowName)));
    });
    model.onGetPanelFooterActions.add((_, options) => {
      if (!onOpenRef.current || options.question?.name !== "records") return;
      options.actions.push(openRecordAction(openTitleRef.current, () => onOpenRef.current(options.panel.getQuestionByName("id")?.value)));
    });
    const filter = model.getQuestionByName("recordFilter");
    if (filter && filterFields) {
      // The Filter control only searches its own fields. Let searchFields also name target fields
      // left out of filterFields, so a search-only field stays out of the All Filters dialog.
      const searchOnly = (searchFields || []).filter((name) => !filterFields.some((field) => field.name === name));
      if (searchOnly.length) {
        const getSearchFields = filter.getSearchFields.bind(filter);
        filter.getSearchFields = () => [
          ...getSearchFields(),
          ...searchOnly.map((name) => filter.findTargetFilterField(name)).filter(Boolean)
        ];
      }
    }
    applyRecords(model.getQuestionByName("records"), kind, records);
    return model;
  }, [schemaKey]);

  useEffect(() => {
    applyRecords(survey.getQuestionByName("records"), kind, records);
  }, [survey, kind, records]);

  return (
    <Paper sx={{ p: 0 }} className={kind === "matrix" ? "record-matrix" : "record-panels"} id={hostId}>
      <div className="survey-host" data-survey-component="SurveyJS renders this">
        <SurveyOutlineLabel />
        <Survey model={survey} />
      </div>
    </Paper>
  );
}
