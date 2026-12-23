import api from "./axios";

const getStudentSchedules = async () => {
  const response = await api.get("/Schedual/GetStudentScheduals", {
    params: {
      StudentId: 164,
    },
  });

  return response.data;
};

export default getStudentSchedules;