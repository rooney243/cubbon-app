import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/AppSideabar/AppSidebar"
import { Header } from "@/components/layout/Header"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
           <Header />

        {children}
      </main>
      
    </SidebarProvider>
  )
}