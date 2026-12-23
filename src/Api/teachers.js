import axios from "axios";

export const getTeachers = async () => {
    const response = await axios.get("/backend/Home/GetTeachers");
    return response.data;
};