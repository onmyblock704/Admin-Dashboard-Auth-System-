import Navbar from "@/components/Navbar";
import {
  Sidebar,
  SidebarProvider,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import Link from "next/link";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">

        <div className="w-[300px] border-r">
          <Sidebar>
            <SidebarContent>
              <SidebarGroup>
                <SidebarMenu>

                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link href="/">Dashboard</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link href="/posts">Posts</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                   <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link href="/users">Users</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
        </div>

        <div className="flex flex-1 flex-col">
          <Navbar />
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>

      </div>
    </SidebarProvider>
  );
};

export default MainLayout;

