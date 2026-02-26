'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer  } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import  Data  from "@/data/analytics";

const AnalyticsChart = () => {
    return <>
    <Card>
    <CardHeader>
        <CardTitle>Analytics For This Year</CardTitle>
        <CardDescription>Views per month</CardDescription>
    </CardHeader>
   <CardContent className="w-full h-[280px] sm:h-[320px] md:h-[380px] lg:h-[420px]">
  <ResponsiveContainer width="100%" height="100%">
    <LineChart data={Data}>
      <CartesianGrid stroke="#ccc" />
      <XAxis dataKey="name" />
      <YAxis />
      <Line type="monotone" dataKey="uv" stroke="#8884d8" />
    </LineChart>
  </ResponsiveContainer>
</CardContent>


    </Card>
       </>;
}
 
export default AnalyticsChart;