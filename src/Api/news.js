import axios from "./axios";

export const getNews = async () => {
    const response = await axios.get("/News");
    return response.data;
};