export default function AdminStatCard({ 
    title, 
    value, 
    valueColor = "text-white" 
}: { 
    title: string, 
    value: string, 
    valueColor?: string 
}) {
    return (
        <div className="bg-[#2a2a2a] rounded-xl p-5 flex flex-col justify-center min-h-[110px]">
            <p className="text-[13px] text-[#a1a1aa] mb-1.5">{title}</p>
            <h3 className={`text-3xl font-semibold ${valueColor}`}>{value}</h3>
        </div>
    );
}
