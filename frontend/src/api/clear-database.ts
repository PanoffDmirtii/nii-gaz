import client from "./client.ts";

export const clearDatabase = () => {
  return client.get("/table-data/clear");
};
