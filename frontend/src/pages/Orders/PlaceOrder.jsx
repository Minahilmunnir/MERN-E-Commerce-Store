import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import Message from "../../components/Message";
import ProgressSteps from "../../components/ProgressSteps";
import Loader from "../../components/Loader";
import { useCreateOrderMutation } from "../../redux/api/orderApiSlice";
import { clearCartItems } from "../../redux/features/cart/cartSlice";
import SEO from "../../components/SEO";

const PlaceOrder = () => {
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const [createOrder, { isLoading, error }] = useCreateOrderMutation();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!cart.shippingAddress.address) navigate("/shipping");
  }, [cart.shippingAddress.address, navigate]);

  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: cart.itemsPrice,
        shippingPrice: cart.shippingPrice,
        taxPrice: cart.taxPrice,
        totalPrice: cart.totalPrice,
      }).unwrap();
      dispatch(clearCartItems());
      navigate(`/order/${res._id}`);
    } catch (error) {
      toast.error(error?.data?.message || "Failed to place order");
    }
  };

  return (
    <div className="page-container fade-in">
      <SEO
        title="Review Your Order"
        description="Review your order items, shipping address and payment method before placing your ShopX order."
        keywords="place order, review order, checkout, ShopX"
        url="https://shopx.com/placeorder"
        noindex={true}
      />
      <ProgressSteps step1 step2 step3 />

      <div className="max-w-4xl mx-auto mt-4">
        <h1 className="text-xl sm:text-2xl font-bold text-white mb-5">Review Order</h1>

        {cart.cartItems.length === 0 ? (
          <Message>Your cart is empty</Message>
        ) : (
          <div className="flex flex-col lg:flex-row gap-5">
            {/* Items */}
            <div className="flex-1 space-y-4">
              <div className="card overflow-hidden">
                <div className="p-4 border-b border-[#2a2a3a]">
                  <h2 className="font-semibold text-white text-sm">Order Items</h2>
                </div>
                <div className="divide-y divide-[#2a2a3a]/50">
                  {cart.cartItems.map((item, index) => (
                    <div key={index} className="flex items-center gap-3 p-4">
                      <img src={item.image} alt={item.name} className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-lg flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <Link to={`/product/${item._id}`} className="text-sm font-medium text-white hover:text-pink-400 transition-colors line-clamp-2 block">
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="card p-4">
                  <h3 className="font-semibold text-white mb-2 text-sm">Shipping</h3>
                  <p className="text-sm text-gray-400">
                    {cart.shippingAddress.address}, {cart.shippingAddress.city} {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
                  </p>
                </div>
                <div className="card p-4">
                  <h3 className="font-semibold text-white mb-2 text-sm">Payment</h3>
                  <p className="text-sm text-gray-400">{cart.paymentMethod}</p>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="lg:w-64 flex-shrink-0">
              <div className="card p-5 lg:sticky lg:top-6">
                <h2 className="font-bold text-white mb-4 text-sm">Order Summary</h2>
                <div className="space-y-2.5 mb-4">
                  <SummaryRow label="Items" value={`$${cart.itemsPrice}`} />
                  <SummaryRow label="Shipping" value={cart.shippingPrice === "0.00" ? "Free" : `$${cart.shippingPrice}`} free={cart.shippingPrice === "0.00"} />
                  <SummaryRow label="Tax" value={`$${cart.taxPrice}`} />
                  <div className="h-px bg-[#2a2a3a]" />
                  <div className="flex justify-between">
                    <span className="font-bold text-white text-sm">Total</span>
                    <span className="font-bold text-pink-400">${cart.totalPrice}</span>
                  </div>
                </div>

                {error && (
                  <div className="mb-3">
                    <Message variant="danger">{error?.data?.message || "Something went wrong"}</Message>
                  </div>
                )}

                <button
                  type="button"
                  className="btn-primary w-full py-3 text-sm"
                  disabled={cart.cartItems.length === 0 || isLoading}
                  onClick={placeOrderHandler}
                >
                  {isLoading ? <span className="flex items-center justify-center gap-2"><Loader size="sm" /> Placing...</span> : "Place Order"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const SummaryRow = ({ label, value, free }) => (
  <div className="flex justify-between text-sm">
    <span className="text-gray-500">{label}</span>
    <span className={free ? "text-emerald-400 font-medium" : "text-white font-medium"}>{value}</span>
  </div>
);

export default PlaceOrder;
