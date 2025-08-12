import axiosClient from "./axiosClient";

const lessonApi = {
  getAll: () => axiosClient.get("/lessons"),
  getById: (id: string) => axiosClient.get(`/lessons/${id}`),
};

export default lessonApi;
