
import { useQuery } from "@tanstack/react-query";
import { getStudentNotifications } from "../../Api/StudentNotificationsApi";

const useStudentNotifications = () => {
  return useQuery({
    queryKey: ["studentNotifications"],
    queryFn: getStudentNotifications,
  });
};

export default useStudentNotifications;
