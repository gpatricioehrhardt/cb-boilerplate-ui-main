import { patientClient } from "../api/clients/patientClient";
import { Patient } from "../api/types/patient.types";

export async function getPatients(): Promise<Patient[]> {
  return await patientClient.getPatients();
}
