import { useState } from 'react';
import FileUpload from './components/Fileupload'
import './App.css'
import { filterdata, groupby,calculateSum,calculateAverage } from './utilis/datautilis'
import ChartView from './components/chart';
export default function App(){
    const [data, setData] = useState<any[]>([]);

  const testData = [
  { name: "Aman", city: "Delhi", sales: 100 },
  { name: "Rahul", city: "Mumbai", sales: 200 },
  { name: "Priya", city: "Delhi", sales: 150 },
];
const filtered = filterdata(testData, "city", ["Delhi"]);

const grouped = groupby(testData, "city");

const totalSales = calculateSum(testData, "sales");

const avgSales = calculateAverage(testData, "sales");



console.log("Filtered:", filtered);
console.log("Grouped:", grouped);
console.log("Total:", totalSales);
console.log("Average:", avgSales);
const chartData = Object.keys(grouped).map((city) => ({
    city,
    totalSales: calculateSum(grouped[city], "sales"),
  }));
  return(
    <div>
      <FileUpload setData={setData} />
      <ChartView data={chartData}/>
      
    </div>
  )
} 