import { r as reactExports, j as jsxRuntimeExports, m as motion, T as Trash2, b as ue } from "./index-Be1P08vt.js";
import { U as Users, A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-CjbSQ6SL.js";
import { S as Skeleton, A as AnimatePresence } from "./skeleton-CCJVAmu2.js";
import { a as useGetAllPatients, b as useDeletePatient, g as getRiskLevelLabel, d as getRiskBadgeClass } from "./patient-CWtTlYTN.js";
import "./button-BXW6kt0f.js";
function DeletePage() {
  const { data: patients, isLoading } = useGetAllPatients();
  const deletePatient = useDeletePatient();
  const [target, setTarget] = reactExports.useState(null);
  const [isDeleting, setIsDeleting] = reactExports.useState(false);
  const handleDelete = async () => {
    if (!target) return;
    setIsDeleting(true);
    try {
      const ok = await deletePatient.mutateAsync(target.patient.id);
      if (ok) {
        ue.success("Patient deleted successfully");
      } else {
        ue.error("Could not delete patient. Record not found.");
      }
    } catch {
      ue.error("Failed to delete patient. Please try again.");
    } finally {
      setIsDeleting(false);
      setTarget(null);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "delete.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-primary text-2xl", children: "Delete Patient" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Select a patient record to permanently remove it. This action cannot be undone." })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", "data-ocid": "delete.loading_state", children: ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-xl" }, k)) }) : !patients || patients.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 text-center",
        "data-ocid": "delete.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 28, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-lg", children: "No patients" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "There are no patient records to delete." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", "data-ocid": "delete.list", children: patients.map((record, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, x: -20 },
        transition: { duration: 0.25, delay: i * 0.04 },
        className: "card-elevated p-4 flex items-center justify-between gap-4",
        "data-ocid": `delete.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground truncate", children: record.patient.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: getRiskBadgeClass(record.report.overall), children: getRiskLevelLabel(record.report.overall) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              "Age ",
              record.patient.age.toString(),
              " · BMI",
              " ",
              record.patient.bmi.toFixed(1),
              " · Glucose",
              " ",
              record.patient.glucose,
              " mg/dL"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setTarget(record),
              "data-ocid": `delete.delete_button.${i + 1}`,
              className: "p-2 rounded-lg text-destructive hover:bg-destructive/10 transition-smooth",
              "aria-label": `Delete ${record.patient.name}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 18 })
            }
          )
        ]
      },
      record.patient.id.toString()
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!target,
        onOpenChange: (open) => {
          if (!open) setTarget(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "delete.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Patient Record" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
              "Are you sure you want to permanently delete",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: target == null ? void 0 : target.patient.name }),
              "? This action cannot be undone."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogCancel,
              {
                "data-ocid": "delete.cancel_button",
                disabled: isDeleting,
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                "data-ocid": "delete.confirm_button",
                disabled: isDeleting,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                children: isDeleting ? "Deleting..." : "Delete"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  DeletePage as default
};
