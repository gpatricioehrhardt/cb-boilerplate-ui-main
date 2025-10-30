import axiosInstance from "../http/axiosInstance";

export const notificationClient = {
  async getNotifications() {
    const { data } = await axiosInstance.get("/notifications");
    return data;
  },
};
