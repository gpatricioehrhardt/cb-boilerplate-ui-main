import React from "react";

import { Backdrop, CircularProgress, Typography, Box } from "@mui/material";
import { LoadingConfig } from "../../../context/LoadingContext";

interface LoadingOverlayProps {
  loading: LoadingConfig;
  variant?: "default" | "white";
}

const LoadingOverlay = ({ loading, variant = "default" }: LoadingOverlayProps) => {
  return (
    <Backdrop
      open={loading.open}
      sx={{
        zIndex: 1300,
        color: variant === "white" ? "inherit" : "#fff",
        backgroundColor: variant === "white" ? "#fff" : "rgba(0,0,0,0.7)",
      }}
    >
      <Box display="flex" flexDirection="column" alignItems="center">
        <CircularProgress color={variant === "white" ? "primary" : "inherit"} />
        {loading.message && (
          <Typography sx={{ mt: 2, color: variant === "white" ? "text.primary" : "#fff" }}>
            {loading.message}
          </Typography>
        )}
      </Box>
    </Backdrop>
  );
};

export default LoadingOverlay;
