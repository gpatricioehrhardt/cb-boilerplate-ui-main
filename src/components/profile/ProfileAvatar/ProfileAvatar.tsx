import React from "react";

import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const ProfileAvatar = () => {
  return (
    <Stack
      direction="row"
      sx={{
        gap: 1.5,
        alignItems: "center",
      }}
    >
      <Avatar sizes="small" alt="Riley Carter" src="/static/images/avatar/7.jpg" sx={{ width: 28, height: 28 }} />
      <Box>
        <Typography variant="body2" sx={{ color: "text.primary" }}>
          Riley Carter
        </Typography>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          riley@email.com
        </Typography>
      </Box>
    </Stack>
  );
};

export default ProfileAvatar;
