import { notificationClient } from "../api/clients/notificationClient";

export async function getNotifications() {
  return await notificationClient.getNotifications();
}
