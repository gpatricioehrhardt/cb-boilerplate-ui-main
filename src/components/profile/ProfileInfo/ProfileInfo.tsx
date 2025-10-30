import React from "react";

import Stack from "@mui/material/Stack";

import ProfileAvatar from "../ProfileAvatar/ProfileAvatar";
import ProfileMenu from "../ProfileMenu/ProfileMenu";
import NotificationBadge from "../../common/NotificationBadge/NotificationBadge";

const ProfileInfo = () => {
  return (
    <Stack
      direction="row"
      sx={{
        gap: 1.5,
        alignItems: "center",
      }}
    >
      <ProfileAvatar />
      <NotificationBadge />
      <ProfileMenu />
    </Stack>
  );
};

export default ProfileInfo;
