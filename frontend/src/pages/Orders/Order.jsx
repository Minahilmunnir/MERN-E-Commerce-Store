import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import Message from "../../components/Message";
import Loader from "../../components/Loader";
import {
  useDeliverOrderMutation,
  useGetOrderDetailsQuery,
  useGetPaypalClientIdQuery,
  usePayOrderMutation,
} from "../../redux/api/orderApiSlice";
import SEO from "../../components/SEO";

const Order = () => {
  const { id: orderId } = useParams();
  const { data: order, refetch, isLoading, error } = useGetOrderDetailsQuery(orderId);
  const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
  const [deliverOrder, { isLoading: loadingDeliver }] = useDeliverOrderMutation();
  const { userInfo } = useSelector((state) => state.auth);
  const [{ isPending }, paypalDispatch] = usePayPalScriptReducer();
  const { data: paypal, isLoading: loadingPayPal, error: errorPayPal } = useGetPaypalClientIdQuery();

  useEffect(() => {
    if (!errorPayPal && !loadingPayPal && paypal?.clientId) {
      const loadScript = async () => {
        paypalDispatch({ type: "resetOptions", value: { "client-id": paypal.clientId, currency: "USD" } });
        paypalDispatch({ type: "setLoadingStatus", value: "pending" });
      };
      if (order && !order.isPaid && !window.paypal) loadScript();
    }
  }, [errorPayPal, loadingPayPal, order, paypal, paypalDispatch]);

  function onApprove(data, actions) {
    return actions.order.capture().then(async (details) => {
      try {
        await payOrder({ orderId, details });
        refetch();
        toast.success("Payment successful!");
      } catch (err) {
        toast.error(err?.data?.message || err.message);
      }
    });
  }

  function createOrder(data, actions) {
    return actions.order.create({ purchase_units: [{ amount: { value: order.totalPrice } }] }).then((id) => id);
  }

  function onError(err) { toast.error(err.message); }

  const deliverHandler = async () => { await deliverOrder(orderId); refetch(); };

  if (isLoading) return <div className="page-container flex justify-center py-20"><Loader size="lg" /></div>;
  if (error) return <div className="page-container"><Message variant="danger">{error?.data?.message || error.message}</Message></div>;

  return (
    <div className="page-container fade-in">
      <SEO
        title={`Order #${order._id.slice(-8)}`}
        description={`Track your ShopX order. Status: ${order.isPaid ? "Paid" : "Payment pending"} | ${order.isDelivered ? "Delivered" : "Not yet delivered"}. Total: $${order.totalPrice}`}
        keywords="order details, order tracking, ShopX"
        url={`https://shopx.com/order/${order._id}`}
        noindex={true}
      />
      <h1 className="text-xl sm:text-2xl font-bold text-white mb-2">Order Details</h1>
      <p className="text-xs font-mono text-gray-500 mb-6">#{order._id}</p>

      <div className="flex flex-col lg:flex-row gap-5">
        {/* Left — items + info */}
        <div className="flex-1 space-y-4">
          {/* Items */}
          <div className="card overflow-hidden">
            <div className="p-4 border-b border-[#2a2a3a]">
              <h2 className="font-semibold text-white text-sm">Items Ordered</h2>
            </div>
            {order.orderItems.length === 0 ? (
              <div className="p-4"><Message>Order is empty</Message></div>
            ) : (
              <div className="divide-y divide-[#2a2a3a]/50">
                {order.orderItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4">
                    <img src={item.image} alt={item.name} className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-lg flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${item.product}`} className="text-sm font-medium text-white hover:text-pink-400 transition-colors line-clamp-2 block">
                        {item.name}
                      </Link>
                      <p className="text-xs text-gray-500 mt-0.5">Qty: {item.qty}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs text-gray-500">${item.price} × {item.qty}</p>
                      <p className="font-semibold text-white text-sm">${(item.qty * item.price).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Shipping + Payment info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="card p-4 space-y-2">
              <h3 className="font-semibold text-white text-sm mb-3">Shipping Info</h3>
              <InfoRow label="Customer" value={order.user.username} />
              <InfoRow label="Email" value={order.user.email} />
              <InfoRow label="Address" value={`${order.shippingAddress.address}, ${order.shippingAddress.city} ${order.shippingAddress.postalCode}, ${order.shippingAddress.country}`} />
              <div className="pt-2">
                {order.isDelivered
                  ? <Message variant="success">Delivered</Message>
                  : <Message variant="warning">Not yet delivered</Message>}
              </div>
            </div>
            <div className="card p-4 space-y-2">
              <h3 className="font-semibold text-white text-sm mb-3">Payment Info</h3>
              <InfoRow label="Method" value={order.paymentMethod} />
              <div className="pt-2">
                {order.isPaid
                  ? <Message variant="success">Paid on {new Date(order.paidAt).toLocaleDateString()}</Message>
                  : <Message variant="danger">Not paid</Message>}
              </div>
            </div>
          </div>
        </div>

        {/* Right — summary + actions */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="card p-5 lg:sticky lg:top-6 space-y-3">
            <h2 className="font-bold text-white text-sm">Order Summary</h2>
            <SummaryRow label="Items" value={`$${order.itemsPrice}`} />
            <SummaryRow label="Shipping" value={`$${order.shippingPrice}`} />
            <SummaryRow label="Tax" value={`$${order.taxPrice}`} />
            <div className="h-px bg-[#2a2a3a]" />
            <div className="flex justify-between">
              <span className="font-bold text-white text-sm">Total</span>
              <span className="font-bold text-pink-400">${order.totalPrice}</span>
            </div>

            {!order.isPaid && (
              <div className="pt-2">
                {loadingPay && <Loader />}
                {isPending ? <Loader /> : (
                  <PayPalButtons createOrder={createOrder} onApprove={onApprove} onError={onError} />
                )}
              </div>
            )}

            {loadingDeliver && <Loader />}
            {userInfo?.isAdmin && order.isPaid && !order.isDelivered && (
              <button
                onClick={deliverHandler}
                className="btn-primary w-full py-2.5 text-sm"
              >
                Mark as Delivered
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ label, value }) => (
  <div className="flex flex-col xs:flex-row xs:gap-2">
    <span className="text-xs text-gray-500 flex-shrink-0">{label}:</span>
    <span className="text-xs text-gray-300 break-all">{value}</span>
  </div>
);

const SummaryRow = ({ label, value }) => (
  <div className="flex justify-between text-sm">
    <span className="text-gray-500">{label}</span>
    <span className="text-white font-medium">{value}</span>
  </div>
);

export default Order;
