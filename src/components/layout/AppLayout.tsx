import Link from 'next/link';
import { Home, Users, MessageSquare, Building, Settings, Bell, Search } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Input } from '../ui/input';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r bg-white flex flex-col items-center py-6 gap-6 z-10 shadow-sm relative shadow-slate-100">
        <div className="w-full px-6 mb-2">
          <Link href="/dashboard" className="flex items-center gap-2 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 tracking-tight">
            <Building className="h-7 w-7 text-blue-600" />
            <span className="hidden lg:block">NEXUS CRM</span>
          </Link>
        </div>

        <nav className="flex-1 w-full flex flex-col gap-2 px-3">
          <SidebarLink href="/dashboard" icon={<Home size={20} />} label="Tổng quan" active />
          <SidebarLink href="/customers" icon={<Users size={20} />} label="Khách hàng" />
          <SidebarLink href="/chat" icon={<MessageSquare size={20} />} label="Tin nhắn (Zalo)" />
          <SidebarLink href="/properties" icon={<Building size={20} />} label="Bất động sản" />
        </nav>

        <div className="w-full px-4 mb-4">
          <div className="p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100">
            <h4 className="font-semibold text-sm text-indigo-900 mb-1">Môi giới xuất sắc</h4>
            <p className="text-xs text-indigo-600 mb-3">Tuần này bạn chốt được 2 deals!</p>
          </div>
        </div>

        <div className="w-full border-t p-4 pb-0 flex items-center gap-3">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-slate-800">Admin Sales</span>
            <span className="text-xs text-slate-500">System Admin</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full bg-slate-50 relative overflow-hidden">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 bg-white/70 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-20">
          <div className="flex items-center w-96 relative">
             <Search className="absolute left-3 text-slate-400 h-4 w-4" />
             <Input placeholder="Tìm kiếm khách hàng, SĐT..." className="pl-9 bg-white border-slate-200 outline-none w-full shadow-sm rounded-full transition-all focus:ring-2 focus:ring-indigo-500/20" />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-full hover:bg-slate-100 transition shadow-sm bg-white border border-slate-100">
              <Bell className="h-5 w-5 text-slate-600" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <Settings className="h-5 w-5 text-slate-400 hover:text-slate-600 cursor-pointer" />
          </div>
        </header>

        {/* Scrollable Main Area */}
        <main className="flex-1 overflow-y-auto p-8 relative scroll-smooth">
          <div className="max-w-7xl mx-auto w-full pb-16">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

function SidebarLink({ href, icon, label, active }: { href: string; icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <Link 
      href={href} 
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all duration-200
        ${active ? 'bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-100/50' : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'}
      `}
    >
      <div className={`${active ? 'text-indigo-600' : 'text-slate-500'}`}>
        {icon}
      </div>
      <span>{label}</span>
    </Link>
  );
}
