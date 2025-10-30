import React from "react";

import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";

import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

import ProfileAvatar from "../../profile/ProfileAvatar/ProfileAvatar";
import MainMenu from "../MainMenu/MainMenu";

const MobileMenu = () => {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  return (
    <>
      <IconButton aria-label="Open menu" onClick={() => setOpen(true)}>
        <MenuRoundedIcon />
      </IconButton>

      <Drawer
        anchor="right"
        open={open}
        onClose={toggleDrawer(false)}
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Stack
          sx={{
            width: "200px",
            height: "100%",
          }}
        >
          <Stack
            sx={{
              p: 2,
            }}
          >
            <ProfileAvatar />
          </Stack>

          <Divider />

          <Stack sx={{ flexGrow: 1 }}>
            <MainMenu />
          </Stack>

          <Divider />

          <Stack
            sx={{
              p: 2,
            }}
          >
            <Button variant="outlined" fullWidth startIcon={<LogoutRoundedIcon />}>
              Logout
            </Button>
          </Stack>
        </Stack>
      </Drawer>
    </>
  );
};

export default MobileMenu;
