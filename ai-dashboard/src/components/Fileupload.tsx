import { useState } from "react";

type Props = {
  setData: React.Dispatch<React.SetStateAction<any[]>>;
};

export default function FileUpload({ setData }: Props) {
  const [data, setLocalData] = useState<any[]>([]);

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("https://cautious-space-yodel-69pr4wgjj4xvfg5w-5000.app.github.dev/upload", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      setLocalData(result.data); // ✅ show table
      setData(result.data);      // ✅ send to App
    } catch (err) {
      console.error("Upload failed", err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gray-100 rounded-2xl shadow-md w-[300px] mx-auto">
      <h2 className="text-xl font-semibold mb-4">Upload CSV</h2>

      <input
        type="file"
        accept=".csv"
        onChange={handleFileUpload}
        className="cursor-pointer border rounded p-2 w-full"
      />

      {/* Table Preview */}
      {data.length > 0 && (
        <div className="overflow-auto mt-4">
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