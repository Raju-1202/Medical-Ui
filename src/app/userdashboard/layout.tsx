import Sidebar from '@/components/Sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-grow w-full max-w-7xl mx-auto border-x border-gray-100 shadow-sm mt-4 mb-4 rounded-xl overflow-hidden min-h-[700px]">
      <div className="hidden md:flex md:w-64 md:flex-col md:inset-y-0">
        <Sidebar />
      </div>
      <div className="flex flex-1 flex-col overflow-hidden bg-white">
        <main className="flex-1 overflow-y-auto w-full p-8 bg-gray-50/50">
          {children}
        </main>
      </div>
    </div>
  );
}
