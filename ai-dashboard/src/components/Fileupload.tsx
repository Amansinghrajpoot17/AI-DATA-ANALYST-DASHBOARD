import { useState } from "react";
// @ts-ignore
import Papa from "papaparse";
type Props = {
  setData: React.Dispatch<React.SetStateAction<any[]>>;
};

export default function FileUpload({ setData }: Props) {
  const [data, setLocalData] = useState([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file= e.target.files?.[0];
    Papa.parse(file,{
      header:true,
      complete:(results:any)=>{
        setLocalData(results.data);
        setData(results.data);
      }
    })
  };

  return (
   <div className="flex flex-col items-center justify-center p-6 bg-gray-100 rounded-2xl shadow-md w-[300px] mx-auto">
      <h2 className="text-xl font-semibold mb-4">Upload CSV</h2>


      <input
        type="file"
        accept=".csv"
        onChange={handleFileUpload}
        className="cursor-pointer bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full shadow-xs placeholder:text-body"
      />

      {/* Table */}
      {data.length > 0 && (
        <div className="overflow-auto">
          <table className="table-auto border w-full">
            <thead>
              <tr>
                {Object.keys(data[0]).map((key) => (
                  <th key={key} className="border px-4 py-2 bg-gray-200">
                    {key}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i}>
                  {Object.values(row).map((val: any, j) => (
                    <td key={j} className="border px-4 py-2">
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
  }