import DashboardCard from "@/components/ui/Dashboard/dashboardcard";
import AnalyticsChart from "@/components/ui/Dashboard/AnalyticsChart";
import PostsTable from "@/components/posts/PostsTable";
import { Folder, MessageCircle, Newspaper, User } from "lucide-react";

export default function DashboardPage() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <DashboardCard title="Posts" count={100} icon={<Newspaper className="text-slate-500 w-6 h-6" />} />
        <DashboardCard title="Categories" count={12} icon={<Folder className="text-slate-500 w-6 h-6" />} />
        <DashboardCard title="Users" count={750} icon={<User className="text-slate-500 w-6 h-6" />} />
        <DashboardCard title="Comments" count={1200} icon={<MessageCircle className="text-slate-500 w-6 h-6" />} />
      </div>

      <div className="mb-6">
        <AnalyticsChart />
      </div>

      <PostsTable title="Latest Posts" limit={5} />
    </>
  );
}

