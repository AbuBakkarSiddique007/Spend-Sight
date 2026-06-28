"use client";

import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function NewUsersBarChart({ data }: { data: { name: string, total: number }[] }) {
    if (!data || data.length === 0) {
        return (
            <div className="h-[200px] flex items-center justify-center text-[#a1a1aa] text-sm">
                No data available
            </div>
        );
    }

    return (
        <div className="h-[220px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#a1a1aa', fontSize: 12 }} 
                        dy={10}
                    />
                    <Tooltip 
                        cursor={{ fill: '#3f3f46', opacity: 0.3 }}
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        formatter={(value: any) => [value, 'New Users']}
                        contentStyle={{ backgroundColor: '#141414', borderColor: '#3f3f46', color: '#fff', borderRadius: '8px' }}
                    />
                    <Bar dataKey="total" fill="#16a34a" radius={0} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
