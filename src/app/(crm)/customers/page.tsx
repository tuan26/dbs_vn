import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Search, Filter, MoreHorizontal, MessageSquare, Phone } from "lucide-react";

export default function CustomersPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Khách Hàng</h2>
          <p className="text-slate-500 mt-1">Quản lý vòng đời và tương tác định tuyến bởi AI.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input placeholder="Tìm tên, SĐT..." className="pl-9 h-10 w-full" />
          </div>
          <button className="h-10 px-4 rounded-md border border-slate-200 bg-white shadow-sm flex items-center gap-2 text-sm font-medium hover:bg-slate-50 text-slate-700">
            <Filter size={16} /> Lọc
          </button>
          <button className="h-10 px-4 rounded-md bg-indigo-600 shadow-sm flex items-center gap-2 text-sm font-medium hover:bg-indigo-700 text-white transition-colors">
            + Thêm KH
          </button>
        </div>
      </div>

      {/* Kanban / Pipeline View */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        <Column title="New" count={12} color="bg-blue-500" bgColor="bg-slate-100">
           <CustomerCard name="Ngô Tuấn A" phone="0901***123" tag="First-time" score="High" />
           <CustomerCard name="Lê Thị B" phone="0982***456" tag="Chung cư" score="Medium" />
        </Column>

        <Column title="Nurturing" count={24} color="bg-indigo-500" bgColor="bg-slate-100">
           <CustomerCard name="Trần Văn C" phone="0913***789" tag="Đầu tư" score="High" />
        </Column>

        <Column title="Potential" count={8} color="bg-purple-500" bgColor="bg-slate-100">
           <CustomerCard name="Phạm D" phone="0934***012" tag="Sẵn tiền" score="High" />
           <CustomerCard name="Nguyễn E" phone="0945***345" tag="Đợi xem nhà" score="High" />
        </Column>

        <Column title="Converted" count={4} color="bg-emerald-500" bgColor="bg-emerald-50/50">
           <CustomerCard name="Hoàng Văn F" phone="0967***678" tag="Đã chốt" score="Done" converted />
        </Column>
      </div>

    </div>
  );
}

function Column({ title, count, children, color, bgColor }: { title: string, count: number, children: React.ReactNode, color: string, bgColor: string }) {
  return (
    <div className={`rounded-xl p-3 flex flex-col gap-3 min-h-[500px] border border-slate-200/60 ${bgColor}`}>
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${color}`}></div>
          <h3 className="font-semibold text-slate-800">{title}</h3>
        </div>
        <Badge variant="secondary" className="bg-white shadow-sm text-slate-600 font-medium">
          {count}
        </Badge>
      </div>
      <div className="flex flex-col gap-3">
        {children}
      </div>
    </div>
  )
}

function CustomerCard({ name, phone, tag, score, converted = false }: { name: string, phone: string, tag: string, score: string, converted?: boolean }) {
  return (
    <Card className="shadow-sm border-slate-200/60 cursor-pointer hover:border-indigo-300 hover:shadow-md transition-all group bg-white">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-indigo-50 text-indigo-700 text-xs font-semibold">{name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h4 className="text-sm font-semibold text-slate-900 leading-none mb-1 group-hover:text-indigo-700 transition-colors">{name}</h4>
              <p className="text-xs text-slate-500">{phone}</p>
            </div>
          </div>
          <button className="text-slate-400 hover:text-slate-600 p-1">
            <MoreHorizontal size={14} />
          </button>
        </div>
        
        <div className="flex gap-2 mb-4">
          <Badge variant="outline" className={`text-[10px] uppercase font-bold py-0 ${converted ? 'border-emerald-200 text-emerald-600 bg-emerald-50' : 'border-slate-200 text-slate-600 bg-slate-50'}`}>
            {tag}
          </Badge>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <button className="h-7 w-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-colors">
              <MessageSquare size={13} />
            </button>
            <button className="h-7 w-7 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-100 transition-colors">
              <Phone size={13} />
            </button>
          </div>
          
          <div className="text-xs font-medium flex items-center gap-1.5 text-slate-500">
             Score: 
             <span className={`font-semibold ${score === 'High' ? 'text-amber-600' : score === 'Done' ? 'text-emerald-600' : 'text-slate-700'}`}>
               {score}
             </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
