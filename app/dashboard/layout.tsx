import Header from "@/components/layout/Header";
import Aside from "@/components/layout/Aside";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen lg:flex">
            {/* Sidebar */}
            <Aside />
            
            {/* Main content area - fixed margin */}
            <div className="flex-1 flex flex-col min-h-screen lg:ml-64">
              {/* Header */}
              <Header />
              
              {/* Main content */}
              <main className="flex-1 p-2 overflow-y-auto">
                {children}
              </main>
            </div>
          </div>
  );
}