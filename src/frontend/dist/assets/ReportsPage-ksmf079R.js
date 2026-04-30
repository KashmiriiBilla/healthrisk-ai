import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a as useNavigate, m as motion, b as ue, A as Activity, T as Trash2 } from "./index-Be1P08vt.js";
import { U as Users, A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-CjbSQ6SL.js";
import { B as Badge, C as ChevronUp, a as ChevronDown } from "./badge-l1SdvFEh.js";
import { P as Primitive } from "./index-D4KgS8IH.js";
import { c as cn, a as useGetAllPatients, b as useDeletePatient, R as RiskLevel, g as getRiskLevelLabel, d as getRiskBadgeClass } from "./patient-CWtTlYTN.js";
import { S as Skeleton, A as AnimatePresence } from "./skeleton-CCJVAmu2.js";
import { D as Droplets, S as Scale, H as Heart } from "./scale-BxIWunVJ.js";
import "./button-BXW6kt0f.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
];
const Thermometer = createLucideIcon("thermometer", __iconNode);
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"];
const FILTER_OPTIONS = [
  { label: "All", value: "all" },
  { label: "Low Risk", value: RiskLevel.Low },
  { label: "Moderate", value: RiskLevel.Moderate },
  { label: "High Risk", value: RiskLevel.High }
];
function MetricTile({ label, value, unit, icon }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-muted/40 rounded-lg p-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
        value,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-normal text-muted-foreground ml-1", children: unit })
      ] })
    ] })
  ] });
}
function RiskRow({ label, level }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: getRiskBadgeClass(level), children: getRiskLevelLabel(level) })
  ] });
}
function DetailPanel({ record, onDelete, isDeleting }) {
  const { patient, report } = record;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, height: 0 },
      animate: { opacity: 1, height: "auto" },
      exit: { opacity: 0, height: 0 },
      transition: { duration: 0.25, ease: "easeInOut" },
      className: "overflow-hidden",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-4 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2", children: "Vitals" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MetricTile,
              {
                label: "Glucose",
                value: patient.glucose.toFixed(1),
                unit: "mg/dL",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { size: 16 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MetricTile,
              {
                label: "Blood Pressure",
                value: patient.bloodPressure.toString(),
                unit: "mmHg",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 16 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MetricTile,
              {
                label: "BMI",
                value: patient.bmi.toFixed(1),
                unit: "kg/m²",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { size: 16 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MetricTile,
              {
                label: "Cholesterol",
                value: patient.cholesterol.toFixed(1),
                unit: "mg/dL",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 16 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1", children: "Risk Assessments" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RiskRow, { label: "Diabetes Risk", level: report.diabetes }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(RiskRow, { label: "Hypertension Risk", level: report.hypertension }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(RiskRow, { label: "Obesity Assessment", level: report.obesity }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(RiskRow, { label: "Heart Disease Risk", level: report.heartDisease })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onDelete,
            disabled: isDeleting,
            "data-ocid": "reports.delete_button",
            className: "flex items-center gap-1.5 text-xs font-medium text-[oklch(var(--critical))] hover:opacity-80 transition-smooth disabled:opacity-50",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 }),
              isDeleting ? "Deleting…" : "Delete patient record"
            ]
          }
        ) })
      ] })
    },
    "detail"
  );
}
function PatientCard({
  record,
  index,
  onDeleteRequest,
  isDeletingId
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const { patient, report } = record;
  const isDeleting = isDeletingId !== null && isDeletingId === patient.id;
  const assessedAt = patient.createdAt ? new Date(Number(patient.createdAt) / 1e6).toLocaleString() : "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 18 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3, delay: index * 0.06 },
      className: "card-elevated p-5",
      "data-ocid": `reports.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full text-left",
            onClick: () => setExpanded((v) => !v),
            "data-ocid": `reports.card.${index + 1}.toggle`,
            "aria-expanded": expanded,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base truncate max-w-[160px]", children: patient.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Badge,
                      {
                        variant: "outline",
                        className: "text-xs shrink-0 border-border text-muted-foreground",
                        children: [
                          "Age ",
                          patient.age.toString()
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1 flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Thermometer, { size: 11 }),
                    assessedAt
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: getRiskBadgeClass(report.overall), children: getRiskLevelLabel(report.overall) }),
                  expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 15, className: "text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 15, className: "text-muted-foreground" })
                ] })
              ] }),
              !expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs border-t border-border pt-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Diabetes" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `${getRiskBadgeClass(report.diabetes)} !px-1.5 !py-0 text-[11px]`,
                      children: getRiskLevelLabel(report.diabetes)
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Hypertension" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `${getRiskBadgeClass(report.hypertension)} !px-1.5 !py-0 text-[11px]`,
                      children: getRiskLevelLabel(report.hypertension)
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Obesity" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `${getRiskBadgeClass(report.obesity)} !px-1.5 !py-0 text-[11px]`,
                      children: getRiskLevelLabel(report.obesity)
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Heart" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `${getRiskBadgeClass(report.heartDisease)} !px-1.5 !py-0 text-[11px]`,
                      children: getRiskLevelLabel(report.heartDisease)
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: expanded && /* @__PURE__ */ jsxRuntimeExports.jsx(
          DetailPanel,
          {
            record,
            onDelete: () => onDeleteRequest(record),
            isDeleting
          }
        ) })
      ]
    }
  );
}
function ReportsPage() {
  const { data: patients, isLoading } = useGetAllPatients();
  const deleteMutation = useDeletePatient();
  const navigate = useNavigate();
  const [filter, setFilter] = reactExports.useState("all");
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [deletingId, setDeletingId] = reactExports.useState(null);
  const filtered = patients ? filter === "all" ? patients : patients.filter((p) => p.report.overall === filter) : [];
  function handleDeleteRequest(record) {
    setDeleteTarget(record);
  }
  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    const id = deleteTarget.patient.id;
    setDeletingId(id);
    setDeleteTarget(null);
    try {
      await deleteMutation.mutateAsync(id);
      ue.success(`${deleteTarget.patient.name}'s record deleted.`);
    } catch {
      ue.error("Failed to delete record. Please try again.");
    } finally {
      setDeletingId(null);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "reports.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-primary text-2xl", children: "Patient Reports" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: isLoading ? "Loading records…" : `${(patients == null ? void 0 : patients.length) ?? 0} patient${(patients == null ? void 0 : patients.length) !== 1 ? "s" : ""} total` })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", "data-ocid": "reports.filter.tab", children: FILTER_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setFilter(opt.value),
          "data-ocid": `reports.filter.${opt.value}.tab`,
          className: `px-3 py-1.5 rounded-full text-xs font-semibold border transition-smooth ${filter === opt.value ? "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-card text-muted-foreground border-border hover:border-primary hover:text-primary"}`,
          children: opt.label
        },
        opt.value
      )) })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4",
        "data-ocid": "reports.loading_state",
        children: SKELETON_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 rounded-xl" }, k))
      }
    ) : filtered.length === 0 ? (
      /* Empty state */
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35 },
          className: "flex flex-col items-center justify-center py-24 text-center",
          "data-ocid": "reports.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 34, className: "text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-lg", children: filter !== "all" ? "No matching records" : "No patient records yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1.5 max-w-xs", children: filter !== "all" ? "Try a different risk filter to see other records." : "Start by entering your first patient's data to generate a risk report." }),
            filter === "all" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => navigate({ to: "/dashboard/new" }),
                "data-ocid": "reports.empty_state.add_button",
                className: "button-primary mt-6",
                children: "Add First Patient"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setFilter("all"),
                "data-ocid": "reports.empty_state.clear_filter.button",
                className: "button-secondary mt-6",
                children: "Clear Filter"
              }
            )
          ]
        }
      )
    ) : (
      /* Card grid */
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4",
          "data-ocid": "reports.list",
          children: filtered.map((record, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            PatientCard,
            {
              record,
              index: i,
              onDeleteRequest: handleDeleteRequest,
              isDeletingId: deletingId
            },
            record.patient.id.toString()
          ))
        }
      )
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deleteTarget,
        onOpenChange: (open) => {
          if (!open) setDeleteTarget(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "reports.delete.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Patient Record" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
              "Are you sure you want to permanently delete",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deleteTarget == null ? void 0 : deleteTarget.patient.name }),
              "'s record? This action cannot be undone."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogCancel,
              {
                "data-ocid": "reports.delete.cancel_button",
                onClick: () => setDeleteTarget(null),
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                "data-ocid": "reports.delete.confirm_button",
                onClick: handleDeleteConfirm,
                className: "bg-[oklch(var(--critical))] text-primary-foreground hover:opacity-90",
                children: "Delete"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  ReportsPage as default
};
