import { useQuery } from "@tanstack/react-query";
import getStudentSchedules from "../../Api/StudentSchedulesApi";

const useStudentSchedules = () => {
  return useQuery({
    queryKey: ["studentSchedules"],
    queryFn: getStudentSchedules,
  });
};

export default useStudentSchedules;