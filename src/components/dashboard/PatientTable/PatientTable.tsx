import React, { useState, useEffect } from "react";

import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";

import { Patient } from "../../../api/types/patient.types";
import { formatDate, getAge } from "../../../helpers/dateTimeHelpers";
import { getPatients } from "../../../services/patientService";

const PatientTable = () => {
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await getPatients();
        setPatients(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetch();
  }, []);

  return (
    <Paper sx={{ width: "100%", overflow: "hidden" }}>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nome</TableCell>
              <TableCell>Documento</TableCell>
              <TableCell>Data de Nascimento</TableCell>
              <TableCell>Data de Cadastro</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {patients.map((patient) => (
              <TableRow hover key={patient.id}>
                <TableCell>{patient.id}</TableCell>
                <TableCell>{`${patient.firstName} ${patient.lastName}`}</TableCell>
                <TableCell>{patient.document}</TableCell>
                <TableCell>
                  {formatDate(patient.birthday, "pt-BR")} ({getAge(patient.birthday)})
                </TableCell>
                <TableCell>{formatDate(patient.createdDate, "pt-BR")}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default PatientTable;
