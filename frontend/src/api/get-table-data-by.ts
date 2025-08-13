import client from "./client.ts";
import type { TableData } from "../store/store.ts";

type Options = {
  page?: number;
  limit?: number;
};

export const getTableDataBy = (
  options?: Options,
): Axios.IPromise<[TableData[], number] | Error> => {
  return client
    .get("/table-data", {
      params: {
        ...(options ? options : null),
      },
    })
    .then(({ data }) => {
      if (!Array.isArray(data)) {
        throw new Error("GET_TABLE_DATA_NOT_ARRAY.ERROR");
      }

      if (Array.isArray(data) && data.length !== 2) {
        throw new Error("BAD_RESPONSE.ERROR");
      }

      return data;
    });
};
