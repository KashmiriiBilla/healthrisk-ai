import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useAddPatient } from "../hooks/usePatients";
import { getRiskLevelLabel } from "../types/patient";

interface FormValues {
  name: string;
  age: string;
  glucose: string;
  bloodPressure: string;
  bmi: string;
  cholesterol: string;
}

type FieldId = keyof FormValues;

interface FieldConfig {
  id: FieldId;
  label: string;
  placeholder: string;
  inputMode?: React.InputHTMLAttributes<HTMLInputElement>["inputMode"];
  step?: string;
  hint?: string;
}

const personalFields: FieldConfig[] = [
  { id: "name", label: "Full Name", placeholder: "e.g. Jane Smith" },
  {
    id: "age",
    label: "Age (years)",
    placeholder: "e.g. 45",
    inputMode: "numeric",
    hint: "18 – 120",
  },
];

const vitalFields: FieldConfig[] = [
  {
    id: "glucose",
    label: "Glucose (mg/dL)",
    placeholder: "e.g. 110",
    inputMode: "decimal",
    hint: "0 – 500",
  },
  {
    id: "bloodPressure",
    label: "Systolic Blood Pressure (mmHg)",
    placeholder: "e.g. 130",
    inputMode: "numeric",
    hint: "0 – 300",
  },
  {
    id: "bmi",
    label: "BMI",
    placeholder: "e.g. 24.5",
    inputMode: "decimal",
    step: "0.1",
    hint: "0 – 60",
  },
  {
    id: "cholesterol",
    label: "Cholesterol (mg/dL)",
    placeholder: "e.g. 195",
    inputMode: "numeric",
    hint: "0 – 500",
  },
];

function numericRange(min: number, max: number, label: string) {
  return (v: string): string | true => {
    const trimmed = v.trim();
    if (!trimmed) return `${label} is required`;
    if (Number.isNaN(Number(trimmed))) return `${label} must be a valid number`;
    const n = Number(trimmed);
    if (n < min) return `${label} must be at least ${min}`;
    if (n > max) return `${label} must be at most ${max}`;
    return true;
  };
}

const fieldRules: Record<FieldId, object> = {
  name: {
    required: "Name is required",
    minLength: { value: 2, message: "Name must be at least 2 characters" },
    maxLength: { value: 100, message: "Name must be at most 100 characters" },
    setValueAs: (v: string) => v.trim(),
  },
  age: { required: "Age is required", validate: numericRange(18, 120, "Age") },
  glucose: {
    required: "Glucose is required",
    validate: numericRange(0, 500, "Glucose"),
  },
  bloodPressure: {
    required: "Blood pressure is required",
    validate: numericRange(0, 300, "Blood pressure"),
  },
  bmi: { required: "BMI is required", validate: numericRange(0, 60, "BMI") },
  cholesterol: {
    required: "Cholesterol is required",
    validate: numericRange(0, 500, "Cholesterol"),
  },
};

function FormField({
  field,
  register,
  error,
}: {
  field: FieldConfig;
  register: ReturnType<typeof useForm<FormValues>>["register"];
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between">
        <Label htmlFor={field.id} className="text-sm font-medium">
          {field.label}
        </Label>
        {field.hint && (
          <span className="text-xs text-muted-foreground">{field.hint}</span>
        )}
      </div>
      <Input
        id={field.id}
        inputMode={field.inputMode}
        step={field.step ?? (field.inputMode === "decimal" ? "any" : undefined)}
        placeholder={field.placeholder}
        data-ocid={`new_patient.${field.id}.input`}
        aria-invalid={!!error}
        aria-describedby={error ? `${field.id}-error` : undefined}
        {...register(field.id, fieldRules[field.id])}
        className={
          error ? "border-destructive focus-visible:ring-destructive" : ""
        }
      />
      {error && (
        <span
          id={`${field.id}-error`}
          role="alert"
          className="text-xs text-destructive"
          data-ocid={`new_patient.${field.id}.field_error`}
        >
          {error}
        </span>
      )}
    </div>
  );
}

export default function NewPatientPage() {
  const navigate = useNavigate();
  const addPatient = useAddPatient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ mode: "onBlur" });

  const onSubmit = async (values: FormValues) => {
    try {
      const result = await addPatient.mutateAsync({
        name: values.name.trim(),
        age: BigInt(Math.round(Number(values.age))),
        glucose: Number.parseFloat(values.glucose),
        bloodPressure: BigInt(Math.round(Number(values.bloodPressure))),
        bmi: Number.parseFloat(values.bmi),
        cholesterol: Number.parseFloat(values.cholesterol),
      });
      toast.success(
        `Patient added successfully — Overall risk: ${getRiskLevelLabel(result.report.overall)}`,
      );
      reset();
      navigate({ to: "/dashboard/reports" });
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Failed to add patient. Please try again.",
      );
    }
  };

  const handleCancel = () => navigate({ to: "/dashboard/reports" });

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      className="max-w-2xl mx-auto py-2"
      data-ocid="new_patient.page"
    >
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.05 }}
        className="mb-6"
      >
        <h1 className="font-display font-bold text-primary text-2xl md:text-3xl">
          New Patient Assessment
        </h1>
        <p className="text-muted-foreground text-sm mt-1.5">
          Enter clinical data to generate an AI-powered risk assessment report.
        </p>
      </motion.div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        data-ocid="new_patient.form"
        className="flex flex-col gap-5"
      >
        {/* Personal Information */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Card data-ocid="new_patient.personal_info.card">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-primary flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-xs font-bold">
                  1
                </span>
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {personalFields.map((field) => (
                <FormField
                  key={field.id}
                  field={field}
                  register={register}
                  error={errors[field.id]?.message}
                />
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Vitals & Lab Values */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.18 }}
        >
          <Card data-ocid="new_patient.vitals.card">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-primary flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-xs font-bold">
                  2
                </span>
                Vitals &amp; Lab Values
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {vitalFields.map((field) => (
                <FormField
                  key={field.id}
                  field={field}
                  register={register}
                  error={errors[field.id]?.message}
                />
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.25 }}
          className="flex flex-col-reverse sm:flex-row gap-3 pt-1"
        >
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            data-ocid="new_patient.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            data-ocid="new_patient.submit_button"
            className="flex-1 sm:flex-none"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Analyzing…
              </span>
            ) : (
              "Generate Risk Assessment"
            )}
          </Button>
        </motion.div>
      </form>
    </motion.div>
  );
}
