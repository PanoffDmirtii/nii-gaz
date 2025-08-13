import * as React from "react";
import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { setData } from "../store/store.ts";
import { getTableDataBy } from "../api/get-table-data-by.ts";

type UseDataType = [
  (options: { page: number; limit: number }) => Promise<void>,
  boolean,
  string | null,
];

export const useGetDataBy = (): UseDataType => {
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string>(null);
  const dispatch = useDispatch();

  const fetching = useCallback(
    async (options: { page: number; limit: number }) => {
      setLoading(true);
      setError(null);

      try {
        const data = await getTableDataBy(options);
        dispatch(setData({ data: data[0], count: data[1] }));
      } catch (error) {
        setError(`Ошибка получения данных: ${error.message}`);
      } finally {
        setLoading(false);
      }
    },
    [dispatch],
  );

  return [fetching, loading, error];
};
