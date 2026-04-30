import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Trash2, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useDeletePatient, useGetAllPatients } from "../hooks/usePatients";
import { getRiskBadgeClass, getRiskLevelLabel } from "../types/patient";
import type { PatientRecord } from "../types/patient";

export default function DeletePage() {
  const { data: patients, isLoading } = useGetAllPatients();
  const deletePatient = useDeletePatient();
  const [target, setTarget] = useState<PatientRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!target) return;
    setIsDeleting(true);
    try {
      const ok = await deletePatient.mutateAsync(target.patient.id);
      if (ok) {
        toast.success("Patient deleted successfully");
      } else {
        toast.error("Could not delete patient. Record not found.");
      }
    } catch {
      toast.error("Failed to delete patient. Please try again.");
    } finally {
      setIsDeleting(false);
      setTarget(null);
    }
  };

  return (
    <div data-ocid="delete.page">
      <div className="mb-6">
        <h1 className="font-display font-bold text-primary text-2xl">
          Delete Patient
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Select a patient record to permanently remove it. This action cannot
          be undone.
        </p>
      </div>

      {isLoading ? (
        <div className="flex flex-col gap-3" data-ocid="delete.loading_state">
          {["a", "b", "c", "d"].map((k) => (
            <Skeleton key={k} className="h-16 rounded-xl" />
          ))}
        </div>
      ) : !patients || patients.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 text-center"
          data-ocid="delete.empty_state"
        >
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Users size={28} className="text-muted-foreground" />
          </div>
          <h3 className="font-display font-semibold text-foreground text-lg">
            No patients
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            There are no patient records to delete.
          </p>
        </div>
      ) : (
        <AnimatePresence>
          <div className="flex flex-col gap-3" data-ocid="delete.list">
            {patients.map((record, i) => (
              <motion.div
                key={record.patient.id.toString()}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25, delay: i * 0.04 }}
                className="card-elevated p-4 flex items-center justify-between gap-4"
                data-ocid={`delete.item.${i + 1}`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground truncate">
                      {record.patient.name}
                    </h3>
                    <span className={getRiskBadgeClass(record.report.overall)}>
                      {getRiskLevelLabel(record.report.overall)}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Age {record.patient.age.toString()} · BMI{" "}
                    {record.patient.bmi.toFixed(1)} · Glucose{" "}
                    {record.patient.glucose} mg/dL
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTarget(record)}
                  data-ocid={`delete.delete_button.${i + 1}`}
                  className="p-2 rounded-lg text-destructive hover:bg-destructive/10 transition-smooth"
                  aria-label={`Delete ${record.patient.name}`}
                >
                  <Trash2 size={18} />
                </button>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      )}

      {/* Confirm Dialog */}
      <AlertDialog
        open={!!target}
        onOpenChange={(open) => {
          if (!open) setTarget(null);
        }}
      >
        <AlertDialogContent data-ocid="delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Patient Record</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to permanently delete{" "}
              <span className="font-semibold text-foreground">
                {target?.patient.name}
              </span>
              ? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="delete.cancel_button"
              disabled={isDeleting}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              data-ocid="delete.confirm_button"
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
