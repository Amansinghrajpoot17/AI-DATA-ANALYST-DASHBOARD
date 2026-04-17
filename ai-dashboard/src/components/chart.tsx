import {
     BarChart,
     Bar,
     LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
  const testData = [
  { name: "Aman", city: "Delhi", sales: 100 },
  { name: "Rahul", city: "Mumbai", sales: 200 },
  { name: "Priya", city: "Delhi", sales: 150 },
];

export default function ChartView({ data }: { data: any[] }) {
  return (
    <div className="w-full h-[400px] bg-white rounded-xl p-4 shadow">
      <h2 className="text-xl font-bold mb-4">Sales by City</h2>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="city" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="totalSales" />
        </BarChart>
       
      </ResponsiveContainer>
      <ResponsiveContainer width={"100%"} height={"100%"}>
  <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="city" />
          <YAxis />
          <Tooltip />
          <Line dataKey="totalSales" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
