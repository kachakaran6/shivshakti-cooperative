import "./globals.css";
import { Providers } from "./providers";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { UIProvider } from "./ui-context";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <UIProvider>
            <div className="flex bg-gray-100 dark:bg-gray-900">
              <Sidebar />
              <div className="flex flex-col w-full min-h-screen">
                <Header />
                <main className="flex-1 p-6">{children}</main>
                <Footer />
              </div>
            </div>
          </UIProvider>
        </Providers>
      </body>
    </html>
  );
}
