import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import RevenueChart from '@/components/RevenueChart';
import OrderTimeChart from '@/components/OrderTimeChart';
import OrderStatsChart from '@/components/OrderStatsChart';
import MostOrdered from '@/components/MostOrdered';
import RatingGauges from '@/components/RatingGauges';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="ml-60">
        {/* Header */}
        <Header />

        {/* Separator */}
        <div className="h-px bg-border-light/40" />

        {/* Dashboard Title */}
        <div className="px-6 py-6">
          <h1 className="text-lg font-medium text-dark">Dashboard</h1>
        </div>

        {/* Dashboard Grid */}
        <div className="px-6 pb-8">
          {/* Top Row: Revenue + Order Time */}
          <div className="grid grid-cols-12 gap-6 mb-6">
            {/* Revenue Chart - spans 8 columns */}
            <div className="col-span-8">
              <RevenueChart />
            </div>
            {/* Order Time Chart - spans 4 columns */}
            <div className="col-span-4">
              <OrderTimeChart />
            </div>
          </div>

          {/* Separator */}
          <div className="h-px bg-border-light/40 mb-6" />

          {/* Bottom Row: Rating + Most Ordered + Order Stats */}
          <div className="grid grid-cols-12 gap-6">
            {/* Rating Gauges - spans 4 columns */}
            <div className="col-span-4">
              <RatingGauges />
            </div>
            {/* Most Ordered - spans 4 columns */}
            <div className="col-span-4">
              <MostOrdered />
            </div>
            {/* Order Stats - spans 4 columns */}
            <div className="col-span-4">
              <OrderStatsChart />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
