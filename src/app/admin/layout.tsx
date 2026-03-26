import AdminSidebar from "@/components/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <AdminSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
         {/* Mobile Header */}
         <header className="md:hidden bg-slate-900 p-4 text-white flex justify-between items-center shadow-md z-20">
            <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">
              Vitalia Admin
            </span>
            <button className="text-2xl text-slate-300 hover:text-white">☰</button>
         </header>
         <main className="flex-1 overflow-y-auto w-full relative">
           <div className="absolute inset-0 bg-slate-50 p-4 sm:p-8">
             {children}
           </div>
         </main>
      </div>
    </div>
  );
}
