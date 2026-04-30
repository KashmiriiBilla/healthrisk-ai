import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Types "../types/patients";
import PatientsLib "../lib/patients";

mixin (patients : List.List<Types.PatientRecord>, state : { var nextId : Nat }) {

  func requireAuth(caller : Principal) {
    if (caller.isAnonymous()) {
      Runtime.trap("Authentication required")
    }
  };

  /// Add a new patient and return the full record with risk report.
  /// Requires authenticated caller (non-anonymous).
  public shared ({ caller }) func addPatient(
    name : Text,
    age : Nat,
    glucose : Float,
    bloodPressure : Nat,
    bmi : Float,
    cholesterol : Float
  ) : async Types.PatientRecord {
    requireAuth(caller);
    let record = PatientsLib.create(patients, state.nextId, name, age, glucose, bloodPressure, bmi, cholesterol);
    state.nextId += 1;
    record
  };

  /// Return all patient records. Requires authenticated caller.
  public shared query ({ caller }) func getAllPatients() : async [Types.PatientRecord] {
    requireAuth(caller);
    PatientsLib.listAll(patients)
  };

  /// Search patients by name (case-insensitive). Requires authenticated caller.
  public shared query ({ caller }) func searchPatients(searchTerm : Text) : async [Types.PatientRecord] {
    requireAuth(caller);
    PatientsLib.search(patients, searchTerm)
  };

  /// Get a single patient by id. Requires authenticated caller.
  public shared query ({ caller }) func getPatient(id : Nat) : async ?Types.PatientRecord {
    requireAuth(caller);
    PatientsLib.getById(patients, id)
  };

  /// Delete a patient by id. Returns true if deleted. Requires authenticated caller.
  public shared ({ caller }) func deletePatient(id : Nat) : async Bool {
    requireAuth(caller);
    PatientsLib.deleteById(patients, id)
  };

};
