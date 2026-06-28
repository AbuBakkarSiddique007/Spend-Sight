import React from 'react';

export default function StatCard({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) {
    
    return (
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-[#0a2342] flex items-center justify-center text-[#4b93ff]">
                {icon}
            </div>
            <div>
                <p className="text-[#a1a1aa] text-sm font-medium">{title}</p>
                <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
            </div>
        </div>
    );
}
