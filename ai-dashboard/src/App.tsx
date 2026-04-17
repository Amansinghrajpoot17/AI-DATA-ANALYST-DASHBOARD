import { useState } from "react";
import FileUpload from "./components/Fileupload";
import ChartView from "./components/chart";
import { groupby, calculateSum } from "./utilis/datautilis";
import "./App.css";

export default function App() {
  const [data, setData] = useState<any[]>([]);

  // 🔥 Process uploaded data only
  const grouped = groupby(data, "city");

  const chartData = Object.keys(grouped).map((city) => ({
    city,
    totalSales: calculateSum(grouped[city], "sales"),
  }));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        AI Data Analytics Dashboard
      </h1>

      <FileUpload setData={setData} />

      {data.length > 0 ? (
        <ChartView data={chartData} />
      ) : (
        <p className="mt-4 text-gray-500">
          Upload a CSV file to see insights
        </p>
      )}
    </div>
  );
}