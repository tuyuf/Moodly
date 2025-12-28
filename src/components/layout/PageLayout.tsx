export default function PageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main className="min-h-screen bg-[#FAF7F2]">{children}</main>;
}
