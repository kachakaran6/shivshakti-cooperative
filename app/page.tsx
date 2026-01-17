import StatCard from "@/components/StatCard";
import PageContainer from "@/components/PageContainer";

export default function Dashboard() {
  return (
    <PageContainer title="Dashboard">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Flats" value="120" />
        <StatCard title="Pending Payments" value="18" />
        <StatCard title="Completed Payments" value="102" />
        <StatCard title="Total Collection" value="₹1,53,000" />
      </div>
    </PageContainer>
  );
}
