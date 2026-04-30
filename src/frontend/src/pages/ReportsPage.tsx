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
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  Activity,
  ChevronDown,
  ChevronUp,
  Droplets,
  Heart,
  Scale,
  Thermometer,
  Trash2,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useDeletePatient, useGetAllPatients } from "../hooks/usePatients";
import type { PatientRecord } from "../types/patient";
import {
  RiskLevel,
  getRiskBadgeClass,
  getRiskLevelLabel,
} from "../types/patient";

// ── Skeleton keys ──────────────────────────────────────────────────────────
const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"];

// ── Filter options ─────────────────────────────────────────────────────────
type FilterLevel = "all" | RiskLevel;

const FILTER_OPTIONS: { label: string; value: FilterLevel }[] = [
  { label: "All", value: "all" },
  { label: "Low Risk", value: RiskLevel.Low },
  { label: "Moderate", value: RiskLevel.Moderate },
  { label: "High Risk", value: RiskLevel.High },
];

// ── Metric tile ────────────────────────────────────────────────────────────
interface MetricTileProps {
  label: string;
  value: string;
  unit: string;
  icon: React.ReactNode;
}
function MetricTile({ label, value, unit, icon }: MetricTileProps) {
  return (
    <div className="flex items-center gap-3 bg-muted/40 rounded-lg p-3">
      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-semibold text-foreground">
          {value}
          <span className="text-xs font-normal text-muted-foreground ml-1">
            {unit}
          </span>
        </p>
      </div>
    </div>
  );
}

// ── Risk row ───────────────────────────────────────────────────────────────
interface RiskRowProps {
  label: string;
  level: RiskLevel;
}
function RiskRow({ label, level }: RiskRowProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={getRiskBadgeClass(level)}>
        {getRiskLevelLabel(level)}
      </span>
    </div>
  );
}

// ── Detail panel ───────────────────────────────────────────────────────────
interface DetailPanelProps {
  record: PatientRecord;
  onDelete: () => void;
  isDeleting: boolean;
}
function DetailPanel({ record, onDelete, isDeleting }: DetailPanelProps) {
  const { patient, report } = record;
  return (
    <motion.div
      key="detail"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="overflow-hidden"
    >
      <div className="pt-4 space-y-4">
        <Separator />
        {/* Metrics grid */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
            Vitals
          </p>
          <div className="grid grid-cols-2 gap-2">
            <MetricTile
              label="Glucose"
              value={patient.glucose.toFixed(1)}
              unit="mg/dL"
              icon={<Droplets size={16} />}
            />
            <MetricTile
              label="Blood Pressure"
              value={patient.bloodPressure.toString()}
              unit="mmHg"
              icon={<Activity size={16} />}
            />
            <MetricTile
              label="BMI"
              value={patient.bmi.toFixed(1)}
              unit="kg/m²"
              icon={<Scale size={16} />}
            />
            <MetricTile
              label="Cholesterol"
              value={patient.cholesterol.toFixed(1)}
              unit="mg/dL"
              icon={<Heart size={16} />}
            />
          </div>
        </div>

        {/* Individual risk assessments */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
            Risk Assessments
          </p>
          <div className="divide-y divide-border">
            <RiskRow label="Diabetes Risk" level={report.diabetes} />
            <RiskRow label="Hypertension Risk" level={report.hypertension} />
            <RiskRow label="Obesity Assessment" level={report.obesity} />
            <RiskRow label="Heart Disease Risk" level={report.heartDisease} />
          </div>
        </div>

        {/* Delete action */}
        <div className="pt-1">
          <button
            type="button"
            onClick={onDelete}
            disabled={isDeleting}
            data-ocid="reports.delete_button"
            className="flex items-center gap-1.5 text-xs font-medium text-[oklch(var(--critical))] hover:opacity-80 transition-smooth disabled:opacity-50"
          >
            <Trash2 size={13} />
            {isDeleting ? "Deleting…" : "Delete patient record"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ── Patient card ───────────────────────────────────────────────────────────
interface PatientCardProps {
  record: PatientRecord;
  index: number;
  onDeleteRequest: (record: PatientRecord) => void;
  isDeletingId: bigint | null;
}
function PatientCard({
  record,
  index,
  onDeleteRequest,
  isDeletingId,
}: PatientCardProps) {
  const [expanded, setExpanded] = useState(false);
  const { patient, report } = record;
  const isDeleting = isDeletingId !== null && isDeletingId === patient.id;

  const assessedAt = patient.createdAt
    ? new Date(Number(patient.createdAt) / 1_000_000).toLocaleString()
    : "—";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="card-elevated p-5"
      data-ocid={`reports.item.${index + 1}`}
    >
      {/* Card header */}
      <button
        type="button"
        className="w-full text-left"
        onClick={() => setExpanded((v) => !v)}
        data-ocid={`reports.card.${index + 1}.toggle`}
        aria-expanded={expanded}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-display font-semibold text-foreground text-base truncate max-w-[160px]">
                {patient.name}
              </h3>
              <Badge
                variant="outline"
                className="text-xs shrink-0 border-border text-muted-foreground"
              >
                Age {patient.age.toString()}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <Thermometer size={11} />
              {assessedAt}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className={getRiskBadgeClass(report.overall)}>
              {getRiskLevelLabel(report.overall)}
            </span>
            {expanded ? (
              <ChevronUp size={15} className="text-muted-foreground" />
            ) : (
              <ChevronDown size={15} className="text-muted-foreground" />
            )}
          </div>
        </div>

        {/* Summary risk row (collapsed view) */}
        {!expanded && (
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs border-t border-border pt-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Diabetes</span>
              <span
                className={`${getRiskBadgeClass(report.diabetes)} !px-1.5 !py-0 text-[11px]`}
              >
                {getRiskLevelLabel(report.diabetes)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Hypertension</span>
              <span
                className={`${getRiskBadgeClass(report.hypertension)} !px-1.5 !py-0 text-[11px]`}
              >
                {getRiskLevelLabel(report.hypertension)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Obesity</span>
              <span
                className={`${getRiskBadgeClass(report.obesity)} !px-1.5 !py-0 text-[11px]`}
              >
                {getRiskLevelLabel(report.obesity)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Heart</span>
              <span
                className={`${getRiskBadgeClass(report.heartDisease)} !px-1.5 !py-0 text-[11px]`}
              >
                {getRiskLevelLabel(report.heartDisease)}
              </span>
            </div>
          </div>
        )}
      </button>

      {/* Expanded detail */}
      <AnimatePresence initial={false}>
        {expanded && (
          <DetailPanel
            record={record}
            onDelete={() => onDeleteRequest(record)}
            isDeleting={isDeleting}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Main page ──────────────────────────────────────────────────────────────
export default function ReportsPage() {
  const { data: patients, isLoading } = useGetAllPatients();
  const deleteMutation = useDeletePatient();
  const navigate = useNavigate();

  const [filter, setFilter] = useState<FilterLevel>("all");
  const [deleteTarget, setDeleteTarget] = useState<PatientRecord | null>(null);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const filtered = patients
    ? filter === "all"
      ? patients
      : patients.filter((p) => p.report.overall === filter)
    : [];

  function handleDeleteRequest(record: PatientRecord) {
    setDeleteTarget(record);
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    const id = deleteTarget.patient.id;
    setDeletingId(id);
    setDeleteTarget(null);
    try {
      await deleteMutation.mutateAsync(id);
      toast.success(`${deleteTarget.patient.name}'s record deleted.`);
    } catch {
      toast.error("Failed to delete record. Please try again.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div data-ocid="reports.page">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display font-bold text-primary text-2xl">
            Patient Reports
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {isLoading
              ? "Loading records…"
              : `${patients?.length ?? 0} patient${patients?.length !== 1 ? "s" : ""} total`}
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 flex-wrap" data-ocid="reports.filter.tab">
          {FILTER_OPTIONS.map((opt) => (
            <button
              type="button"
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              data-ocid={`reports.filter.${opt.value}.tab`}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-smooth ${
                filter === opt.value
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-card text-muted-foreground border-border hover:border-primary hover:text-primary"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Loading state */}
      {isLoading ? (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
          data-ocid="reports.loading_state"
        >
          {SKELETON_KEYS.map((k) => (
            <Skeleton key={k} className="h-48 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        /* Empty state */
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col items-center justify-center py-24 text-center"
          data-ocid="reports.empty_state"
        >
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-5">
            <Users size={34} className="text-primary" />
          </div>
          <h3 className="font-display font-semibold text-foreground text-lg">
            {filter !== "all"
              ? "No matching records"
              : "No patient records yet"}
          </h3>
          <p className="text-muted-foreground text-sm mt-1.5 max-w-xs">
            {filter !== "all"
              ? "Try a different risk filter to see other records."
              : "Start by entering your first patient's data to generate a risk report."}
          </p>
          {filter === "all" ? (
            <button
              type="button"
              onClick={() => navigate({ to: "/dashboard/new" })}
              data-ocid="reports.empty_state.add_button"
              className="button-primary mt-6"
            >
              Add First Patient
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFilter("all")}
              data-ocid="reports.empty_state.clear_filter.button"
              className="button-secondary mt-6"
            >
              Clear Filter
            </button>
          )}
        </motion.div>
      ) : (
        /* Card grid */
        <div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
          data-ocid="reports.list"
        >
          {filtered.map((record, i) => (
            <PatientCard
              key={record.patient.id.toString()}
              record={record}
              index={i}
              onDeleteRequest={handleDeleteRequest}
              isDeletingId={deletingId}
            />
          ))}
        </div>
      )}

      {/* Delete confirmation dialog */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent data-ocid="reports.delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Patient Record</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to permanently delete{" "}
              <strong>{deleteTarget?.patient.name}</strong>'s record? This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="reports.delete.cancel_button"
              onClick={() => setDeleteTarget(null)}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="reports.delete.confirm_button"
              onClick={handleDeleteConfirm}
              className="bg-[oklch(var(--critical))] text-primary-foreground hover:opacity-90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
