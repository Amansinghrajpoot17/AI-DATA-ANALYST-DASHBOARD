export const getColumns= (data:any[])=>{
    if(!data.length)return[];
    return Object.keys(data[0])
};
export const filterdata= (
    data:any[],
    column:string,
    value:any[]
)=>{
return data.filter((row)=> row[column]===value);
};
export const groupby=(data:any[], key:string )=>{
return data.reduce((acc:any, item:any)=>{
    const group= item[key];
    if(! acc[group]) acc[group]= [];
    acc[group].push(item);
    return acc;

},{});
};
export const calculateSum = (data: any[], column: string) => {
  return data.reduce((sum, row) => sum + Number(row[column] || 0), 0);
};
export const calculateAverage = (data: any[], column: string) => {
  if (!data.length) return 0;
  return calculateSum(data, column) / data.length;
}; 


