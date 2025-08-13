import client from "./client.ts";

export const uploadFile = (formData: FormData): Axios.IPromise<void> => {
  return client
    .post("/table-data/upload/excel", formData)
    .then(({ data }) => data);
};
