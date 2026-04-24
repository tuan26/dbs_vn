import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Activity, Users, Building2, TrendingUp, AlertCircle, ArrowUpRight, Clock } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h2>
          <p className="text-slate-500 mt-1">Theo dõi hoạt động kinh doanh và hiệu suất AI Tương tác.</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-emerald-600 bg-emerald-50 border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
            Zalo AI: Active
          </Badge>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPIItem title="Tổng Khách Hàng" value="1,248" index="+12% so với tháng trước" icon={<Users className="w-4 h-4 text-emerald-600" />} />
        <KPIItem title="Chưa Follow-up > 3 ngày" value="14" index="Cần xử lý ngay" icon={<AlertCircle className="w-4 h-4 text-rose-600" />} color="text-rose-600" />
        <KPIItem title="Cuộc hội thoại hôm nay" value="86" index="AI đang xử lý 70%" icon={<Activity className="w-4 h-4 text-blue-600" />} />
        <KPIItem title="Bất động sản Đang bán" value="342" index="+5 căn mới hôm nay" icon={<Building2 className="w-4 h-4 text-indigo-600" />} />
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        
        {/* Phễu Bán Hàng */}
        <Card className="md:col-span-4 border-none shadow-sm shadow-slate-200 ring-1 ring-slate-200/50">
          <CardHeader>
            <CardTitle className="text-lg">Phễu Bán Hàng (CRM Funnel)</CardTitle>
            <CardDescription>Tỷ lệ chuyển đổi khách hàng qua các giai đoạn.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-5 mt-4">
               <FunnelBar label="NEW (Khách mới)" count={450} color="bg-blue-500" percent={100} />
               <FunnelBar label="NURTURING (Đang chăm sóc)" count={220} color="bg-indigo-500" percent={48} />
               <FunnelBar label="POTENTIAL (Tiềm năng)" count={85} color="bg-purple-500" percent={18} />
               <FunnelBar label="CONVERTED (Đã chốt)" count={12} color="bg-emerald-500" percent={3} />
            </div>
          </CardContent>
        </Card>

        {/* Top Khách Mới & HOT */}
        <Card className="md:col-span-3 border-none shadow-sm shadow-slate-200 ring-1 ring-slate-200/50">
          <CardHeader>
            <CardTitle className="text-lg">Khách Hàng HOT 🚀</CardTitle>
            <CardDescription>Khách tương tác nhiều trong tuần này.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center">
                  <Avatar className="h-10 w-10 border border-slate-100">
                    <AvatarImage src={`https://i.pravatar.cc/150?u=${i}`} alt="Avatar" />
                    <AvatarFallback>KH</AvatarFallback>
                  </Avatar>
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">Nguyễn Văn Khách {i}</p>
                    <p className="text-xs text-slate-500 flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      Tương tác 2h trước
                    </p>
                  </div>
                  <div className="ml-auto font-medium text-sm text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                    {89 - i * 5}% Score
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}

function KPIItem({ title, value, index, icon, color = "text-slate-900" }: { title: string, value: string, index: string, icon: React.ReactNode, color?: string }) {
  return (
    <Card className="border-none shadow-sm shadow-slate-200 ring-1 ring-slate-200/50 hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-slate-600">
          {title}
        </CardTitle>
        <div className="p-2 bg-slate-50 rounded-lg">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className={`text-3xl font-bold tracking-tight ${color}`}>{value}</div>
        <p className="text-xs text-slate-500 mt-1 flex items-center">
          <TrendingUp className="w-3 h-3 mr-1 text-emerald-500" />
          {index}
        </p>
      </CardContent>
    </Card>
  )
}

function FunnelBar({ label, count, color, percent }: { label: string, count: number, color: string, percent: number }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1.5 font-medium">
        <span className="text-slate-700">{label}</span>
        <span className="text-slate-900">{count} khách</span>
      </div>
      <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
        <div 
          className={`h-full ${color} rounded-full transition-all duration-1000 ease-in-out`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
