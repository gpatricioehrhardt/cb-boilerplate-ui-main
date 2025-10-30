import React from "react";

import Stack from "@mui/material/Stack";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";

import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";
import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import HelpRoundedIcon from "@mui/icons-material/HelpRounded";

const MainMenu = () => {
  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: "space-between" }}>
      <List dense>
        <ListItem disablePadding>
          <ListItemButton selected={true}>
            <ListItemIcon sx={{ minWidth: 0 }}>
              <HomeRoundedIcon />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton selected={false}>
            <ListItemIcon sx={{ minWidth: 0 }}>
              <AnalyticsRoundedIcon />
            </ListItemIcon>
            <ListItemText primary="Análise" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton selected={false}>
            <ListItemIcon sx={{ minWidth: 0 }}>
              <PeopleRoundedIcon />
            </ListItemIcon>
            <ListItemText primary="Pacientes" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton selected={false}>
            <ListItemIcon sx={{ minWidth: 0 }}>
              <AssignmentRoundedIcon />
            </ListItemIcon>
            <ListItemText primary="Agendamentos" />
          </ListItemButton>
        </ListItem>
      </List>

      <List dense>
        <ListItem disablePadding>
          <ListItemButton selected={false}>
            <ListItemIcon sx={{ minWidth: 0 }}>
              <SettingsRoundedIcon />
            </ListItemIcon>
            <ListItemText primary="Preferências" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton selected={false}>
            <ListItemIcon sx={{ minWidth: 0 }}>
              <InfoRoundedIcon />
            </ListItemIcon>
            <ListItemText primary="Sobre" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton selected={false}>
            <ListItemIcon sx={{ minWidth: 0 }}>
              <HelpRoundedIcon />
            </ListItemIcon>
            <ListItemText primary="Ajuda" />
          </ListItemButton>
        </ListItem>
      </List>
    </Stack>
  );
};

export default MainMenu;
