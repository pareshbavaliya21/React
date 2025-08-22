import * as React from "react";
import { BarChart, PieChart } from "@mui/x-charts";

export default function ChartsOverviewDemo() {
  return (
    <>
      <BarChart
        series={[
          {
            data: [35, 51, 15, 600], // Data for each quarter (Q1, Q2, Q3, Q4)
            color: ["#05eaee", "#04ec2f", "#3357FF", "#e2d110"], // Assigning different colors for each bar
          },
        ]}
        height={290}
        width={450}
        xAxis={[
          {
            data: ["Tempresure", "eel like", "Q3", "Q4"], // Labels for the x-axis
            scaleType: "band",
            tickFormatter: (value) => `${value}`, // Displaying the labels (Q1, Q2, Q3, Q4)
          },
        ]}
        margin={{ top: 10, bottom: 30, left: 40, right: 10 }}
      />
      <PieChart
        series={[
          {
            data: [
              { id: 0, value: 10, label: "series A" },
              { id: 1, value: 15, label: "series B" },
              { id: 2, value: 20, label: "series C" },
            ],
          },
        ]}
        width={400}
        height={200}
      />
    </>
  );
}
