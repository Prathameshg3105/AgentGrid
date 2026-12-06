
import Sidebar from "@/components/ui/sidebar";
import Header from "@/components/ui/header";

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="min-h-screen lg:ml-64">
        <Header />
        {children}
      </main>
    </div>
  );
}
