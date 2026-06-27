import Chart from "react-apexcharts";
import { useGetUsersQuery } from "../../redux/api/usersApiSlice";
import {
  useGetTotalOrdersQuery,
  useGetTotalSalesByDateQuery,
  useGetTotalSalesQuery,
} from "../../redux/api/orderApiSlice";
import { useState, useEffect } from "react";
import AdminMenu from "./AdminMenu";
import OrderList from "./OrderList";
import Loader from "../../components/Loader";
import { FaDollarSign, FaUsers, FaShoppingBag } from "react-icons/fa";

const AdminDashboard = () => {
  const { data: sales, isLoading } = useGetTotalSalesQuery();
  const { data: customers, isLoading: loading } = useGetUsersQuery();
  const { data: orders, isLoading: loadingTwo } = useGetTotalOrdersQuery();
  const { data: salesDetail } = useGetTotalSalesByDateQuery();

  const [chartState, setChartState] = useState({
    options: {
      chart: { type: "bar", background: "transparent", toolbar: { show: false } },
      theme: { mode: "dark" },
      colors: ["#e91e8c"],
      plotOptions: { bar: { borderRadius: 6, columnWidth: "50%" } },
      dataLabels: { enabled: false },
      grid: { borderColor: "#2a2a3a", strokeDashArray: 4 },
      xaxis: { categories: [], labels: { style: { colors: "#888", fontSize: "11px" } } },
      yaxis: { labels: { style: { colors: "#888", fontSize: "11px" } } },
      tooltip: { theme: "dark" },
    },
    series: [{ name: "Sales ($)", data: [] }],
  });

  useEffect(() => {
    if (salesDetail) {
      setChartState((prev) => ({
        ...prev,
        options: {
          ...prev.options,
          xaxis: { ...prev.options.xaxis, categories: salesDetail.map((i) => i._id) },
        },
        series: [{ name: "Sales ($)", data: salesDetail.map((i) => i.totalSales) }],
      }));
    }
  }, [salesDetail]);

  const stats = [
    { label: "Total Revenue", value: isLoading ? null : `$${Number(sales?.totalSales || 0).toFixed(2)}`, icon: <FaDollarSign />, color: "from-pink-500 to-pink-700", glow: "shadow-pink-500/20" },
    { label: "Customers", value: loading ? null : customers?.length, icon: <FaUsers />, color: "from-blue-500 to-blue-700", glow: "shadow-blue-500/20" },
    { label: "Total Orders", value: loadingTwo ? null : orders?.totalOrders, icon: <FaShoppingBag />, color: "from-violet-500 to-violet-700", glow: "shadow-violet-500/20" },
  ];

  return (
    <div className="page-container fade-in">
      <AdminMenu />
      <h1 className="text-xl sm:text-2xl font-bold text-white mb-6">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className={`card p-5 shadow-lg ${stat.glow}`}>
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-3 shadow-lg`}>
              {stat.icon}
            </div>
            <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
            <p className="text-xl sm:text-2xl font-bold text-white">
              {stat.value === null ? <Loader size="sm" /> : stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="card p-4 sm:p-6 mb-6 overflow-hidden">
        <h2 className="font-semibold text-white mb-4 text-sm">Sales Overview</h2>
        <div className="w-full overflow-x-auto">
          <Chart options={chartState.options} series={chartState.series} type="bar" height={240} />
        </div>
      </div>

      {/* Orders */}
      <div>
        <h2 className="font-semibold text-white mb-4 text-sm">Recent Orders</h2>
        <OrderList />
      </div>
    </div>
  );
};

export default AdminDashboard;
