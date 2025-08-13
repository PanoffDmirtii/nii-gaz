import { LineChart } from "@mui/x-charts/LineChart";

type Props = {
  chart: [string, number, number][];
};

export const CustomChart = (props: Props) => {
  const { chart } = props;

  const month = chart.map((item) => {
    return new Date(item[0]).toLocaleString("ru-RU", { month: "short" });
  });
  const averagePoints = chart.map((item) => item[1]);
  const maxPoints = chart.map((item) => item[2]);

  return (
    <LineChart
      height={300}
      series={[
        {
          data: averagePoints,
          label: "Факт. среднесут. расход (qср.ф) млн.м3/сут",
          color: "#007DF0",
          curve: "linear",
        },
        {
          data: maxPoints,
          label: "Технич. возм. проп. способн. (qср.р) млн. м3/сут",
          color: "#F04F47",
          curve: "linear",
        },
      ]}
      xAxis={[{ scaleType: "point", data: month }]}
      yAxis={[{ width: 50 }]}
    />
  );
};
