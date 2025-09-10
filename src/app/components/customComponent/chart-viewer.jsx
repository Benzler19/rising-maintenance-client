"use client"
import React from "react";
import { useEffect, useState } from "react";
import dynamic from 'next/dynamic'
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

function ChartViewer(props) {
  const series = [
    {
      name: 'series-1',
      data: props.data,
    },
  ];

  const options = {
    chart: {
      type: "area",
      fontFamily: "Inter, sans-serif",
      dropShadow: {
        enabled: false,
      },
      toolbar: {
        show: false,
      },
    },
    tooltip: {
      enabled: false,
      x: {
        show: false,
      },
      y: {
        show: false,
      },
    },
    colors: ["#30c8ac"],
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      curve: "straight",
      lineCap: "butt",
      colors: undefined,
      width: 2.5,
      dashArray: 0,
    },
    markers: {
      size: 0,
    },
    grid: {
      show: false,
      strokeDashArray: 4,
      padding: {
        left: 0,
        right: 0,
        top: 0,
      },
    },
    xaxis: {
      labels: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      show: false,
    },
  };
  return <div>{typeof window !== "undefined" &&  <Chart options={options} series={series} type="line" width={"50%"} />}</div>;
}

export default ChartViewer;
