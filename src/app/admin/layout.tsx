import "@/app/globals.css";

export const metadata = {
  title: "Admin Dashboard",
  description: "Hidden administration console",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 flex">
      {children}
    </div>
  );
}
