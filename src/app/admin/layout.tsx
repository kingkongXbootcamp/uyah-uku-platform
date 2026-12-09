import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminTopbar from '@/components/admin/AdminTopbar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className='min-h-screen bg-[#F5FAFC] md:flex'>
      <AdminSidebar />

      <div className='min-w-0 flex-1'>
        <AdminTopbar />

        <main className='p-5 md:p-8'>{children}</main>
      </div>
    </div>
  );
}
