import * as React from "react";
import styles from "./styles.module.css";
import { CustomTable } from "./components/custom-table/custom-table.tsx";
import { useGetDataBy } from "./hooks/use-get-data-by.ts";
import { useDispatch, useSelector } from "react-redux";
import { reset, setError } from "./store/store.ts";
import { UploadFile } from "./ui/upload-file/upload-file.tsx";
import { uploadFile } from "./api/upload-file.ts";
import { clearDatabase } from "./api/clear-database.ts";
import { Alert, AlertTitle } from "@mui/material";

function App() {
  const [fileLoading, setFileLoading] = React.useState<boolean>(false);
  const [resetDbLoading, setResetDbLoading] = React.useState<boolean>(false);
  const { pagination, error } = useSelector((state) => state.table);
  const dispatch = useDispatch();
  const [fetchingData] = useGetDataBy();

  const sendFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target?.files[0]) {
      setFileLoading(true);
      dispatch(setError(null));

      const formData = new FormData();
      formData.append("file", e.target?.files[0]);

      try {
        await uploadFile(formData);
        await fetchingData({ page: pagination.page, limit: pagination.limit });
      } catch (error) {
        dispatch(setError(`Ошибка загрузки файла: ${error.message}`));
      } finally {
        setFileLoading(false);
        e.target.value = "";
      }
    }
  };

  const handleResetDb = async () => {
    setResetDbLoading(true);
    try {
      await clearDatabase();
      dispatch(reset());
    } catch (error) {
      console.error(error);
    } finally {
      setResetDbLoading(false);
    }
  };

  return (
    <div className={styles.block}>
      <div className={styles.content}>
        <div className={styles.actions}>
          <div className={styles.left}>
            <div>
              <UploadFile
                label="Загрузить данные"
                onChange={sendFile}
                disabled={fileLoading}
                isLoading={fileLoading}
              />
            </div>
            <div>
              <button
                className={styles.btnResetDb}
                onClick={handleResetDb}
                disabled={resetDbLoading}
              >
                Очистить бд
              </button>
            </div>
          </div>
          <div className={styles.right}>
            {error && (
              <Alert severity="error" onClose={() => dispatch(setError(null))}>
                <AlertTitle>Error</AlertTitle>
                {error}
              </Alert>
            )}
          </div>
        </div>
        <CustomTable />
      </div>
    </div>
  );
}

export default App;
