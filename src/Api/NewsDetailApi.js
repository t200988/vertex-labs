import axios from "./axios";

export const getNewsDetail = async (newsId) => {
  const response = await axios.get(`/News/${newsId}`);

  return response.data;
};

export const addNewsLike = async (newsId) => {
  const response = await axios.post(`/News/NewsLike/${newsId}`);
  return response.data;
};

export const addNewsDisLike = async (newsId) => {
  const response = await axios.post(`/News/NewsDissLike/${newsId}`);
  return response.data;
};

export const deleteNewsLike = async (newsLikeId) => {
  const response = await axios.delete("/News/DeleteLikeNews", {
    data: {
      deleteEntityId: newsLikeId,
    },
  });

  return response.data;
};