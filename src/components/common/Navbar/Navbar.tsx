import React from "react";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";

import Logo from "../Logo/Logo";
import ProfileInfo from "../../profile/ProfileInfo/ProfileInfo";
import MobileMenu from "../MobileMenu/MobileMenu";

const Navbar = () => {
  return (
    <AppBar
      position="fixed"
      sx={{
        bgcolor: "background.paper",
        boxShadow: 0,
        borderBottom: "1px solid",
        borderColor: "divider",
        zIndex: 1201,
      }}
    >
      <Toolbar variant="regular">
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            flexGrow: 1,
            width: "100%",
            gap: 1,
          }}
        >
          <Logo />

          <Box
            sx={{
              display: { xs: "none", md: "block" },
            }}
          >
            <ProfileInfo />
          </Box>

          <Box
            sx={{
              display: { xs: "auto", md: "none" },
            }}
          >
            <MobileMenu />
          </Box>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
