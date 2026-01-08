"use client";

import { useEffect, useRef } from "react";
import * as echarts from "echarts/core";
import {
  GridComponent,
  GridComponentOption,
  TitleComponent,
  TooltipComponent,
} from "echarts/components";
import { BarChart, BarSeriesOption } from "echarts/charts";
import { CanvasRenderer } from "echarts/renderers";

// ECharts-д компонентуудыг бүртгэх
echarts.use([
  GridComponent,
  TitleComponent,
  TooltipComponent,
  BarChart,
  CanvasRenderer,
]);

type EChartsOption = echarts.ComposeOption<
  GridComponentOption | BarSeriesOption
>;

type EchartBarProps = {
  xAxisData: string[];
  yAxisData: number[];
  title?: string;
};

export default function EChartsBar({
  xAxisData,
  yAxisData,
  title = "Bar Chart",
}: EchartBarProps) {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);

    const option: EChartsOption = {
      title: { text: title },
      tooltip: { trigger: "axis" },
      xAxis: {
        type: "category",
        data: xAxisData,
      },
      yAxis: {
        type: "value",
      },
      series: [
        {
          data: yAxisData,
          type: "bar",
        },
      ],
    };

    chart.setOption(option);

    const handleResize = () => chart.resize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.dispose();
    };
  }, [xAxisData, yAxisData, title]);

  return <div ref={chartRef} style={{ width: "100%", height: 400 }} />;
}
