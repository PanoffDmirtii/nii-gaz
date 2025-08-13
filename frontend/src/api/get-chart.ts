import client from "./client.ts";

export const getChart = (
  point: string,
): Axios.IPromise<[string, number, number][]> => {
  return client
    .get(`/table-data/chart?point=${point}`)
    .then(({ data }) => data);
};
