import { useQuery } from "@tanstack/react-query";
import getStudentCourses from "../../Api/StudentCoursesApi";

const useStudentCourses = () => {
  return useQuery({
    queryKey: ["studentCourses"],
    queryFn: getStudentCourses,
  });
};

export default useStudentCourses;