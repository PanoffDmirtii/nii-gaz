import * as React from "react";
import {
  Paper,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Table,
  TableBody,
  styled,
} from "@mui/material";
import styles from "./styles.module.css";
import { CustomDialog } from "../custom-dialog/custom-dialog.tsx";
import { useDispatch, useSelector } from "react-redux";
import { select, nextLimit, nextPage } from "../../store/store.ts";
import { useGetDataBy } from "../../hooks/use-get-data-by.ts";
import classNames from "classnames";

const BorderedTableCell = styled(TableCell)(({ theme }) => ({
  border: "1px solid #e0e0e0",
  color: "#111827",
  padding: theme.spacing(1),
  textAlign: "center",
  "&.MuiTableCell-head": {
    fontWeight: "bold",
  },
}));

const ConnectionPointCell = styled(BorderedTableCell)(({ theme }) => ({
  padding: theme.spacing(1),
  color: "#111827",
  minWidth: 200,
  "& > div": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "& > span": {
      flex: 1,
      padding: "8px",
      "&:first-of-type": {
        borderRight: "1px solid #e0e0e0",
      },
    },
  },
}));

export const CustomTable = () => {
  const [isOpenModal, setIsOpenModal] = React.useState<boolean>(false);
  const { pagination, data, count, selected } = useSelector(
    (state) => state.table,
  );
  const dispatch = useDispatch();
  const [fetchData] = useGetDataBy();

  React.useEffect(() => {
    void fetchData({ page: pagination.page, limit: pagination.limit });
  }, [fetchData, pagination.limit, pagination.page]);

  const handleOpenModal = async (item) => {
    dispatch(select(item));
    setIsOpenModal(true);
  };

  const handleCloseModal = () => {
    setIsOpenModal(false);
  };

  const handleOnChangeLimit = (event) => {
    dispatch(nextLimit(event.target.value));
  };

  const handleOnChangePage = (event, value) => {
    const nextValue = value > 0 ? value : 1;
    dispatch(nextPage(nextValue));
  };

  return (
    <>
      <Paper sx={{ width: "100%" }}>
        <TableContainer>
          <Table stickyHeader aria-label="sticky table">
            <TableHead sx="table-header">
              <TableRow sx={{ verticalAlign: "top" }}>
                <BorderedTableCell align="center" rowSpan={2}>
                  Магистральный распределительный газопровод
                </BorderedTableCell>
                <ConnectionPointCell align="center" rowSpan={2}>
                  <div>Точка подключения</div>
                  <div>
                    <span>МГ (РГ, КС, УРГ)</span>
                    <span style={{ flex: 1 }}>км</span>
                  </div>
                </ConnectionPointCell>
                <BorderedTableCell align="center" rowSpan={2}>
                  Период
                </BorderedTableCell>
                <BorderedTableCell align="center" rowSpan={2}>
                  Уровень загрузки
                </BorderedTableCell>
                <BorderedTableCell align="center" rowSpan={2}>
                  Факт. среднесут. расход (qср.ф) млн.м3/сут
                </BorderedTableCell>
                <BorderedTableCell align="center" rowSpan={2}>
                  Технич. возм. проп. способн. (qср.р) млн. м3/сут
                </BorderedTableCell>
                <BorderedTableCell align="center" rowSpan={2}>
                  График
                </BorderedTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((item, index) => (
                <TableRow key={index}>
                  <BorderedTableCell align="center">
                    {item.name}
                  </BorderedTableCell>
                  <ConnectionPointCell align="center">
                    <div>
                      <span>{item.point}</span>
                      <span> {item.distance ?? "-"}</span>
                    </div>
                  </ConnectionPointCell>
                  <BorderedTableCell align="center">
                    {item.date}
                  </BorderedTableCell>
                  <BorderedTableCell align="center">
                    <div className={styles.progressBar}>
                      <div
                        className={classNames([
                          styles.progressBarFill,
                          {
                            [styles.highLevel]: Number(item.level) >= 40,
                          },
                        ])}
                        style={{ width: `${item.level}%` }}
                      />
                      <span className={styles.progressBarText}>
                        {item.level}%
                      </span>
                    </div>
                  </BorderedTableCell>
                  <BorderedTableCell align="center">
                    {item.average}
                  </BorderedTableCell>
                  <BorderedTableCell align="center">
                    {item.max}
                  </BorderedTableCell>
                  <BorderedTableCell align="center">
                    <button
                      className={styles.chartBtn}
                      onClick={() => handleOpenModal(item)}
                    >
                      <img src="chart.svg" alt="chart" />
                    </button>
                  </BorderedTableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={count}
          rowsPerPage={pagination.limit}
          page={pagination.page}
          onRowsPerPageChange={handleOnChangeLimit}
          onPageChange={handleOnChangePage}
        />
      </Paper>
      {selected && (
        <CustomDialog open={isOpenModal} onClose={handleCloseModal} />
      )}
    </>
  );
};
