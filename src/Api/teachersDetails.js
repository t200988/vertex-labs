import axios from "axios";

export const getTeacherDetails = async (teacherId) => {
  const response = await axios.get(
    "/backend/Home/GetTeacherDetails",
    {
      params: {
        TeacherId: teacherId,
      },
    },
  );

  return response.data;
};