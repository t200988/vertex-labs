
import api from "./axios";

// دریافت اعلان‌های خوانده‌نشده
export const getStudentNotifications = async () => {
  const response = await api.get(
    "/v2/notification/alert/mineNoSeen"
  );

  return response.data;
};

// علامت‌گذاری اعلان به‌عنوان دیده‌شده
export const markNotificationAsSeen = async (id) => {
  const response = await api.patch(
    `/v2/notification/alert/see/${id}`
  );

  return response.data;
};
