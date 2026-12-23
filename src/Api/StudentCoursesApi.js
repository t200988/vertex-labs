import api from "./axios";

const getStudentCourses = async () => {
  const response = await api.get("/SharePanel/GetMyCourses");

  return response.data;
};

export default getStudentCourses;