import React from "react";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";

import Navbar from "../../components/common/Navbar/Navbar";
import SideMenu from "../../components/common/SideMenu/SideMenu";
import DashboardContent from "../../components/dashboard/DashboardContent/DashboardContent";

const DashboardPage = () => {
  return (
    <Box sx={{ display: "flex" }}>
      <Navbar />
      <SideMenu />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          overflow: "auto",
        }}
      >
        <Stack>
          <Toolbar />
          <Stack
            sx={{
              p: 2,
            }}
          >
            <DashboardContent />
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

export default DashboardPage;
