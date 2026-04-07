import NavbarPlain from "@/components/ui/NavbarPlain";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-void text-text-primary bg-dot-grid">
      <NavbarPlain />
      <main className="container mx-auto px-4 py-2">{children}</main>
    </div>
  );
}
