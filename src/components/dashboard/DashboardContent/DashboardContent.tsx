import React from "react";

import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import PatientTable from "../PatientTable/PatientTable";
import LoadingToggle from "../LoadingToggle/LoadingToggle";

const DashboardContent = () => {
  return (
    <Box sx={{ width: "100%", maxWidth: "100%" }}>
      <Typography component="h2" variant="h6" sx={{ mb: 2 }}>
        Dashboard
      </Typography>
      <Grid container spacing={2} columns={12}>
        <Grid size={{ xs: 12 }}>
          <PatientTable />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <LoadingToggle />
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardContent;
