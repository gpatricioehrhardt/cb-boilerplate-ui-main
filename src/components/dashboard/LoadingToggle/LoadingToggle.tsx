import React from "react";

import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

import { useLoading } from "../../../context/LoadingContext";

const LoadingToggle = () => {
  const { showLoading, hideLoading } = useLoading();

  return (
    <Stack direction="row" spacing={2} sx={{ my: 3 }}>
      <Button
        variant="contained"
        color="secondary"
        onClick={() => {
          showLoading("Carregando dados de pacientes...");
          setTimeout(hideLoading, 3000);
        }}
      >
        Loading Padrão
      </Button>
      <Button
        variant="contained"
        color="primary"
        onClick={() => {
          showLoading("Carregando dados de pacientes...", "white");
          setTimeout(hideLoading, 3000);
        }}
      >
        Loading Opaco
      </Button>
    </Stack>
  );
};

export default LoadingToggle;
