'use client';

import { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';

export default function SystemMetricsChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState({
    cpu: [] as number[],
    memory: [] as number[],
    disk: [] as number[],
    network: [] as number[],
  });

  useEffect(() => {
    // Generate initial data
    const generateData = () => ({
      cpu: Array.from({ length: 60 }, () => Math.random() * 40 + 20),
      memory: Array.from({ length: 60 }, () => Math.random() * 30 + 50),
      disk: Array.from({ length: 60 }, () => Math.random() * 20 + 15),
      network: Array.from({ length: 60 }, () => Math.random() * 50 + 30),
    });

    setData(generateData());

    // Update data every 2 seconds
    const interval = setInterval(() => {
      setData(prev => ({
        cpu: [...prev.cpu.slice(1), Math.random() * 40 + 20],
        memory: [...prev.memory.slice(1), Math.random() * 30 + 50],
        disk: [...prev.disk.slice(1), Math.random() * 20 + 15],
        network: [...prev.network.slice(1), Math.random() * 50 + 30],
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);

    const timeLabels = Array.from({ length: 60 }, (_, i) => {
      const seconds = 60 - i;
      return `${seconds}s`;
    }).reverse();

    const option = {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'cross'
        }
      },
      legend: {
        data: ['CPU', 'Memory', 'Disk I/O', 'Network'],
        textStyle: {
          color: '#6b7280'
        },
        bottom: 0
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '10%',
        top: '5%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: timeLabels,
        axisLine: {
          lineStyle: {
            color: '#e5e7eb'
          }
        },
        axisLabel: {
          color: '#6b7280',
          interval: 14
        }
      },
      yAxis: {
        type: 'value',
        max: 100,
        axisLabel: {
          color: '#6b7280',
          formatter: '{value}%'
        },
        splitLine: {
          lineStyle: {
            color: '#f3f4f6'
          }
        }
      },
      series: [
        {
          name: 'CPU',
          type: 'line',
          smooth: true,
          data: data.cpu,
          itemStyle: {
            color: '#3b82f6'
          },
          lineStyle: {
            width: 2
          },
          showSymbol: false
        },
        {
          name: 'Memory',
          type: 'line',
          smooth: true,
          data: data.memory,
          itemStyle: {
            color: '#f59e0b'
          },
          lineStyle: {
            width: 2
          },
          showSymbol: false
        },
        {
          name: 'Disk I/O',
          type: 'line',
          smooth: true,
          data: data.disk,
          itemStyle: {
            color: '#10b981'
          },
          lineStyle: {
            width: 2
          },
          showSymbol: false
        },
        {
          name: 'Network',
          type: 'line',
          smooth: true,
          data: data.network,
          itemStyle: {
            color: '#8b5cf6'
          },
          lineStyle: {
            width: 2
          },
          showSymbol: false
        }
      ]
    };

    chart.setOption(option);

    const handleResize = () => chart.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.dispose();
    };
  }, [data]);

  return <div ref={chartRef} style={{ width: '100%', height: '350px' }} />;
}
