import List "mo:core/List";
import Types "types/patients";
import PatientsApi "mixins/patients-api";

actor {
  let patients = List.empty<Types.PatientRecord>();
  let state = { var nextId : Nat = 0 };

  include PatientsApi(patients, state);
};
