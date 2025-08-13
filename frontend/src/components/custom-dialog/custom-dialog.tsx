import * as React from "react";
import { Alert, AlertTitle, Dialog } from "@mui/material";
import styles from "./styles.module.css";
import { CustomChart } from "../custom-chart/custom-chart.tsx";
import { useSelector } from "react-redux";
import { getChart } from "../../api/get-chart.ts";

type Props = {
  open: boolean;
  onClose: () => void;
};

export const CustomDialog = (props: Props) => {
  const { open, onClose } = props;
  const [isLoadingChart, setIsLoadingChart] = React.useState(false);
  const [chart, setChart] = React.useState<[string, number, number][] | null>(
    null,
  );
  const [error, setError] = React.useState<string | null>(null);
  const { selected } = useSelector((state) => state.table);

  React.useEffect(() => {
    if (!open || !selected) {
      return;
    }

    setIsLoadingChart(true);

    getChart(selected.name)
      .then((result) => {
        setChart(result);
      })
      .catch((error) => {
        setError(`Ошибка загрзуки графика: ${error.message}`);
      })
      .finally(() => {
        setIsLoadingChart(false);
      });
  }, [open, selected]);

  const handleOnClose = () => {
    setError(null);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleOnClose} fullWidth={true} maxWidth="lg">
      <div className={styles.content}>
        <h2 className={styles.title}>Загрузка МРГ</h2>
        <div className={styles.description}>
          {`${selected.name}. Подача газа от ${selected.distance || "-"} км ${selected.point}`}
        </div>
        <div className={styles.measurement}>млн м³/сут.</div>
        <div className={styles.chart}>
          {isLoadingChart && "LOADING"}
          {error && (
            <Alert severity="error">
              <AlertTitle>Error</AlertTitle>
              {error}
            </Alert>
          )}
          {!isLoadingChart && chart && <CustomChart chart={chart} />}
        </div>
      </div>
    </Dialog>
  );
};
