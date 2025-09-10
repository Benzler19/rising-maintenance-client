import React from "react"
import Chart from "react-apexcharts"
const BarChart = () => {
  const options = {
    chart: {
      stacked: true,
      stackType: "10",
    },
    plotOptions: {
      bar: {
        horizontal: true,
      },
    },
  }

  const series = [
    {
      name: "Marine Sprite",
      data: [44, 55, 41, 37, 22, 43, 21],
    },
    {
      name: "Striking Calf",
      data: [53, 32, 33, 52, 13, 43, 32],
    },
    {
      name: "Tank Picture",
      data: [12, 17, 11, 9, 15, 11, 20],
    },
    {
      name: "Bucket Slope",
      data: [9, 7, 5, 8, 6, 9, 4],
    },
    {
      name: "Reborn Kid",
      data: [25, 12, 19, 32, 25, 24, 10],
    },
  ]
  return <Chart className="" options={options} series={series} type="bar"  height={250}/>
}

export default BarChart
