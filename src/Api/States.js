import axios from "axios";

export const getStats = async () => {
    const response = await axios.get("/backend/Home/LandingReport");
    return response.data;
};