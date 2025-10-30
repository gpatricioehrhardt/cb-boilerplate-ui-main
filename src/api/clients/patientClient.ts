import axiosInstance from "../http/axiosInstance";
import { Patient } from "../types/patient.types";

export const patientClient = {
  async getPatients(): Promise<Patient[]> {
    const { data } = await axiosInstance.get("/patients");
    return data;
  },
};
