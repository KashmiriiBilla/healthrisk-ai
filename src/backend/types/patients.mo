import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type RiskLevel = {
    #Low;
    #Moderate;
    #High;
    #Underweight;
    #Normal;
    #Overweight;
  };

  public type RiskReport = {
    diabetes : RiskLevel;
    hypertension : RiskLevel;
    obesity : RiskLevel;
    heartDisease : RiskLevel;
    overall : RiskLevel;
  };

  public type Patient = {
    id : UserId;
    name : Text;
    age : Nat;
    glucose : Float;
    bloodPressure : Nat;
    bmi : Float;
    cholesterol : Float;
    createdAt : Timestamp;
  };

  public type PatientRecord = {
    patient : Patient;
    report : RiskReport;
  };
};
