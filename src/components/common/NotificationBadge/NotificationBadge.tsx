import React, { useState, useEffect } from "react";

import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Badge from "@mui/material/Badge";

import NotificationsIcon from "@mui/icons-material/Notifications";

import { getNotifications } from "../../../services/notificationService";
import { Notification } from "../../../api/types/notification.types";
import { timeAgo } from "../../../helpers/dateTimeHelpers";

const NotificationBadge = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await getNotifications();
        setNotifications(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetch();
  }, []);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <>
      <IconButton aria-label="Open notifications" onClick={handleOpen} size="small">
        <Badge badgeContent={notifications.filter((n) => !n.read).length} variant="dot" color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        {notifications.map((notification, idx) => (
          <MenuItem key={idx} onClick={handleClose}>
            <Stack gap="1">
              <Typography variant="body2">{notification.message}</Typography>
              <Typography variant="caption" color="text.secondary">
                {timeAgo(new Date(notification.date))}
              </Typography>
            </Stack>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default NotificationBadge;
