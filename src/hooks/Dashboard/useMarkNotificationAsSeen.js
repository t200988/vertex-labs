import { useMutation, useQueryClient } from "@tanstack/react-query";
import { markNotificationAsSeen } from "../../Api/StudentNotificationsApi";

const useMarkNotificationAsSeen = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markNotificationAsSeen,

    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({
          queryKey: ["studentNotifications"],
        });
      }
    },
  });
};

export default useMarkNotificationAsSeen;