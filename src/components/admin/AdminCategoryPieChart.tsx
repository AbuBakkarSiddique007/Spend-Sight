"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ['#1d4ed8', '#047857', '#b45309', '#be185d', '#6d28d9', '#c2410c', '#0f766e', '#3f3f46'];

export default function AdminCategoryPieChart({ data }: { data: { name: string, value: number }[] }) {
    if (!data || data.length === 0) {
        return <div className="h-[220px] flex items-center justify-center text-[#a1a1aa] text-sm">No data available</div>;
    }

    const total = data.reduce((sum, item) => sum + item.value, 0);

    return (
        <div className="h-[220px] w-full flex flex-col pt-2">
            <ResponsiveContainer width="100%" height="75%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        outerRadius={75}
                        stroke="none"
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip 
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        formatter={(value: any) => `৳${Number(value).toFixed(2)}`}
                        contentStyle={{ backgroundColor: '#141414', borderColor: '#3f3f46', color: '#fff', borderRadius: '8px' }}
                    />
                </PieChart>
            </ResponsiveContainer>
            
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 mt-4 h-[25%] px-4">
                {data.map((entry, index) => {
                    const percentage = total > 0 ? Math.round((entry.value / total) * 100) : 0;
                    return (
                        <div key={entry.name} className="flex items-center text-[11px] text-[#a1a1aa] font-medium">
                            <span 
                                className="w-2 h-2 rounded-full mr-1.5" 
                                style={{ backgroundColor: COLORS[index % COLORS.length] }}
                            />
                            {entry.name} {percentage}%
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
