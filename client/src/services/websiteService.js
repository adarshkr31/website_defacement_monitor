import API from "../api/axios";

export const addWebsite = async (data) => {
  const response = await API.post("/websites", data);
  return response.data;
};

export const getWebsites = async () => {
  const response = await API.get("/websites");
  return response.data;
};

export const checkWebsite = async (id) => {
  const response = await API.put(`/websites/check/${id}`);
  return response.data;
};
export const deleteWebsite = async (id) => {
  const response = await API.delete(`/websites/${id}`);
  return response.data;
};