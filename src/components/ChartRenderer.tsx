import React from 'react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartRendererProps {
  data: {
    type?: string;
    labels?: string[];
    data?: string[];
    title?: string;
    color?: string;
  };
}

export const ChartRenderer: React.FC<ChartRendererProps> = ({ data }) => {
  const chartData = data.labels?.map((label, i) => ({
    name: label,
    value: parseFloat(data.data?.[i] || '0') || 0
  })) || [];

  const color = data.color || '#8b5cf6';

  switch (data.type) {
    case 'line':
      return (
        <div className="w-full h-80">
          <h3 className="text-2xl font-semibold mb-4 text-center">{data.title}</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke={color} strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      );
    case 'bar':
      return (
        <div className="w-full h-80">
          <h3 className="text-2xl font-semibold mb-4 text-center">{data.title}</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill={color} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      );
    case 'area':
      return (
        <div className="w-full h-80">
          <h3 className="text-2xl font-semibold mb-4 text-center">{data.title}</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="value" fill={color} stroke={color} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      );
    default:
      return null;
  }
};
