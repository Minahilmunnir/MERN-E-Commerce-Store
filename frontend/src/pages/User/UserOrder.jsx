import Message from "../../components/Message";
import Loader from "../../components/Loader";
import { Link } from "react-router-dom";
import { useGetMyOrdersQuery } from "../../redux/api/orderApiSlice";
import { FaBoxOpen } from "react-icons/fa";
import SEO from "../../components/SEO";

const UserOrder = () => {
  const { data: orders, isLoading, error } = useGetMyOrdersQuery();

  return (
    <div className="page-container fade-in">
      <SEO
        title="My Orders"
        description="View your complete ShopX order history. Track payment and delivery status for all your orders."
        keywords="my orders, order history, track orders, ShopX"
        url="https://shopx.com/user-orders"
        noindex={true}
      />
      <h1 className="text-xl sm:text-2xl font-bold text-white mb-5">My Orders</h1>

      {isLoading ? (
        <div className="flex justify-center py-10"><Loader /></div>
      ) : error ? (
        <Message variant="danger">{error?.data?.error || error.error}</Message>
      ) : orders?.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500">
          <FaBoxOpen size={50} className="text-gray-700 mb-4" />
          <p className="text-lg font-medium text-white mb-2">No orders yet</p>
          <p className="text-sm mb-6">Your order history will appear here.</p>
          <Link to="/shop" className="btn-primary px-8 py-3">Start Shopping</Link>
        </div>
      ) : (
        <div className="card overflow-hidden">
          {/* Mobile cards */}
          <div className="sm:hidden divide-y divide-[#2a2a3a]/50">
            {orders.map((order) => (
              <div key={order._id} className="p-4 flex items-center gap-3">
                <img src={order.orderItems[0]?.image} alt="order" className="w-12 h-12 object-cover rounded-lg flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-mono text-gray-500">#{order._id.slice(-8)}</p>
                  <p className="text-sm font-bold text-pink-400">${order.totalPrice}</p>
                  <div className="flex gap-2 mt-1">
                    {order.isPaid ? <span className="badge badge-green text-[10px]">Paid</span> : <span className="badge badge-red text-[10px]">Unpaid</span>}
                    {order.isDelivered ? <span className="badge badge-green text-[10px]">Delivered</span> : <span className="badge badge-red text-[10px]">Pending</span>}
                  </div>
                </div>
                <Link to={`/order/${order._id}`} className="text-xs font-medium text-pink-400 flex-shrink-0">View →</Link>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Delivery</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td><img src={order.orderItems[0]?.image} alt="order" className="w-11 h-11 object-cover rounded-lg" /></td>
                    <td><span className="text-xs font-mono text-gray-500">#{order._id.slice(-8)}</span></td>
                    <td><span className="text-sm text-gray-400">{order.createdAt?.substring(0, 10)}</span></td>
                    <td><span className="font-semibold text-pink-400">${order.totalPrice}</span></td>
                    <td>{order.isPaid ? <span className="badge badge-green">Paid</span> : <span className="badge badge-red">Pending</span>}</td>
                    <td>{order.isDelivered ? <span className="badge badge-green">Delivered</span> : <span className="badge badge-red">Pending</span>}</td>
                    <td><Link to={`/order/${order._id}`} className="text-xs font-medium text-pink-400 hover:text-pink-300 transition-colors">View →</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserOrder;
