import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/patients";

module {
  public type PatientRecord = Types.PatientRecord;
  public type Patient = Types.Patient;
  public type RiskReport = Types.RiskReport;
  public type RiskLevel = Types.RiskLevel;

  /// Compute diabetes risk from glucose level (mg/dL)
  public func diabetesRisk(glucose : Float) : RiskLevel {
    if (glucose < 100.0) { #Low }
    else if (glucose <= 125.0) { #Moderate }
    else { #High }
  };

  /// Compute hypertension risk from systolic blood pressure (mmHg)
  public func hypertensionRisk(bloodPressure : Nat) : RiskLevel {
    if (bloodPressure < 120) { #Low }
    else if (bloodPressure <= 139) { #Moderate }
    else { #High }
  };

  /// Compute obesity risk from BMI
  public func obesityRisk(bmi : Float) : RiskLevel {
    if (bmi < 18.5) { #Underweight }
    else if (bmi < 25.0) { #Normal }
    else if (bmi < 30.0) { #Overweight }
    else { #High }
  };

  /// Compute heart disease risk from cholesterol, BP, and age
  public func heartDiseaseRisk(cholesterol : Float, bloodPressure : Nat, age : Nat) : RiskLevel {
    if (cholesterol >= 240.0 or bloodPressure >= 160 or age >= 65) {
      #High
    } else if (cholesterol < 200.0 and bloodPressure < 130 and age < 45) {
      #Low
    } else {
      #Moderate
    }
  };

  /// Severity score for overall risk computation (Underweight/Normal/Overweight treated as Low)
  func severityScore(level : RiskLevel) : Nat {
    switch (level) {
      case (#Low or #Underweight or #Normal or #Overweight) { 0 };
      case (#Moderate) { 1 };
      case (#High) { 2 };
    }
  };

  /// Compute overall risk as maximum severity across all four conditions
  public func overallRisk(report : RiskReport) : RiskLevel {
    let scores = [
      severityScore(report.diabetes),
      severityScore(report.hypertension),
      severityScore(report.obesity),
      severityScore(report.heartDisease),
    ];
    let maxScore = scores.foldLeft(0, func(acc, s) = if (s > acc) s else acc);
    if (maxScore >= 2) { #High }
    else if (maxScore == 1) { #Moderate }
    else { #Low }
  };

  /// Build a full RiskReport for a patient's vitals
  public func buildReport(glucose : Float, bloodPressure : Nat, bmi : Float, cholesterol : Float, age : Nat) : RiskReport {
    let diabetes = diabetesRisk(glucose);
    let hypertension = hypertensionRisk(bloodPressure);
    let obesity = obesityRisk(bmi);
    let heartDisease = heartDiseaseRisk(cholesterol, bloodPressure, age);
    let partial : RiskReport = { diabetes; hypertension; obesity; heartDisease; overall = #Low };
    let overall = overallRisk(partial);
    { diabetes; hypertension; obesity; heartDisease; overall }
  };

  /// Create a new PatientRecord with auto-assigned id and timestamp
  public func create(
    patients : List.List<PatientRecord>,
    nextId : Nat,
    name : Text,
    age : Nat,
    glucose : Float,
    bloodPressure : Nat,
    bmi : Float,
    cholesterol : Float
  ) : PatientRecord {
    let report = buildReport(glucose, bloodPressure, bmi, cholesterol, age);
    let patient : Patient = {
      id = nextId;
      name;
      age;
      glucose;
      bloodPressure;
      bmi;
      cholesterol;
      createdAt = Time.now();
    };
    let record : PatientRecord = { patient; report };
    patients.add(record);
    record
  };

  /// Return all patient records as an immutable array
  public func listAll(patients : List.List<PatientRecord>) : [PatientRecord] {
    patients.toArray()
  };

  /// Search patients by name (case-insensitive substring match)
  public func search(patients : List.List<PatientRecord>, searchTerm : Text) : [PatientRecord] {
    let lower = searchTerm.toLower();
    patients.toArray().filter(func(r : PatientRecord) : Bool {
      r.patient.name.toLower().contains(#text lower)
    })
  };

  /// Get a single patient record by id
  public func getById(patients : List.List<PatientRecord>, id : Nat) : ?PatientRecord {
    patients.find(func(r : PatientRecord) : Bool { r.patient.id == id })
  };

  /// Delete a patient by id; returns true if found and removed, false otherwise
  public func deleteById(patients : List.List<PatientRecord>, id : Nat) : Bool {
    let sizeBefore = patients.size();
    let filtered = patients.filter(func(r : PatientRecord) : Bool { r.patient.id != id });
    patients.clear();
    patients.append(filtered);
    patients.size() < sizeBefore
  };
};
