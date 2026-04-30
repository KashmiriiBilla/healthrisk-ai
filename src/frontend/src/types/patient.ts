import type { Patient, PatientRecord, RiskReport } from "../backend";
import { RiskLevel } from "../backend";

export type { Patient, PatientRecord, RiskReport };
export { RiskLevel };

export function getRiskLevelLabel(level: RiskLevel): string {
  switch (level) {
    case RiskLevel.Low:
      return "Low";
    case RiskLevel.Moderate:
      return "Moderate";
    case RiskLevel.High:
      return "High";
    case RiskLevel.Normal:
      return "Normal";
    case RiskLevel.Overweight:
      return "Overweight";
    case RiskLevel.Underweight:
      return "Underweight";
    default:
      return "Unknown";
  }
}

export function getRiskBadgeClass(level: RiskLevel): string {
  switch (level) {
    case RiskLevel.Low:
    case RiskLevel.Normal:
      return "risk-badge-low";
    case RiskLevel.Moderate:
    case RiskLevel.Overweight:
    case RiskLevel.Underweight:
      return "risk-badge-moderate";
    case RiskLevel.High:
      return "risk-badge-high";
    default:
      return "risk-badge-low";
  }
}

export function getOverallRiskClass(level: RiskLevel): string {
  switch (level) {
    case RiskLevel.Low:
    case RiskLevel.Normal:
      return "text-[oklch(var(--success))]";
    case RiskLevel.Moderate:
    case RiskLevel.Overweight:
    case RiskLevel.Underweight:
      return "text-[oklch(var(--warning))]";
    case RiskLevel.High:
      return "text-[oklch(var(--critical))]";
    default:
      return "text-muted-foreground";
  }
}
