'use client';

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';
import './LineChart.css';
import { useSelector } from 'react-redux';
import { useState, useEffect } from 'react';

const LineChartComponent = () => {
  const TotalJobs = useSelector((state) => state.api.TotalJobs);
  const filteredData=useSelector((state) => state.api.filteredData)

  const [data, setData] = useState([]);

  // check last 7 days (excluding today)
  const checkDate = (job) => {
    const updatedDate = new Date(job.createdAt);
    const now = new Date();

    const diffInMs = now - updatedDate;
    const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

    return diffInDays >= 1 && diffInDays <= 7;
  };

  useEffect(() => {
    if (!TotalJobs?.length) return;

    const week = {};

    // count jobs
    filteredData.forEach((job) => {
      if (checkDate(job)) {
        const date = job.createdAt.split('T')[0];
        week[date] = (week[date] || 0) + 1;
      }
    });

    // fill missing last 7 days (excluding today)
    for (let i = 1; i <= 7; i++) {
      const d = new Date(Date.now() - i * 86400000)
        .toISOString()
        .split('T')[0];

      if (!(d in week)) {
        week[d] = 0;
      }
    }

    // convert to recharts format
    const list = Object.keys(week)
      .sort()
      .map((key) => ({
        date: key,
        applications: week[key],
      }));

    setData(list);
  }, [filteredData]);

  return (
    <LineChart
    style={{ width: '100%', aspectRatio: 1.618, }}
     margin={{ top: 20, right: 20, bottom: 5, left: 0, }}
     
      data={data}
    
    >
      <CartesianGrid stroke="#aaa" strokeDasharray="5 5" />

      <Line
        type="monotone"
        dataKey="applications"
        stroke="purple"
        strokeWidth={2}
        name="Jobs in last 7 days"
      />

      <XAxis dataKey="date" />
      <YAxis />
      <Legend />

      <RechartsDevtools />
    </LineChart>
  );
};

export default LineChartComponent;