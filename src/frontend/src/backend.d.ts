import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type UserId = bigint;
export type Timestamp = bigint;
export interface RiskReport {
    hypertension: RiskLevel;
    overall: RiskLevel;
    obesity: RiskLevel;
    heartDisease: RiskLevel;
    diabetes: RiskLevel;
}
export interface PatientRecord {
    report: RiskReport;
    patient: Patient;
}
export interface Patient {
    id: UserId;
    age: bigint;
    bmi: number;
    name: string;
    createdAt: Timestamp;
    bloodPressure: bigint;
    glucose: number;
    cholesterol: number;
}
export enum RiskLevel {
    Low = "Low",
    High = "High",
    Normal = "Normal",
    Overweight = "Overweight",
    Moderate = "Moderate",
    Underweight = "Underweight"
}
export interface backendInterface {
    addPatient(name: string, age: bigint, glucose: number, bloodPressure: bigint, bmi: number, cholesterol: number): Promise<PatientRecord>;
    deletePatient(id: bigint): Promise<boolean>;
    getAllPatients(): Promise<Array<PatientRecord>>;
    getPatient(id: bigint): Promise<PatientRecord | null>;
    searchPatients(searchTerm: string): Promise<Array<PatientRecord>>;
}
