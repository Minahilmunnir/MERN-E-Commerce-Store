import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { saveShippingAddress, savePaymentMethod } from "../../redux/features/cart/cartSlice";
import ProgressSteps from "../../components/ProgressSteps";
import { FiMapPin, FiCreditCard } from "react-icons/fi";
import SEO from "../../components/SEO";

const Shipping = () => {
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  const [paymentMethod, setPaymentMethod] = useState("PayPal");
  const [address, setAddress] = useState(shippingAddress.address || "");
  const [city, setCity] = useState(shippingAddress.city || "");
  const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || "");
  const [country, setCountry] = useState(shippingAddress.country || "");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    dispatch(savePaymentMethod(paymentMethod));
    navigate("/placeorder");
  };

  return (
    <div className="page-container fade-in">
      <ProgressSteps step1 step2 />
      <SEO
        title="Shipping Details"
        description="Enter your shipping address and select payment method to complete your ShopX order."
        keywords="shipping, delivery address, checkout, ShopX"
        url="https://shopx.com/shipping"
        noindex={true}
      />

      <div className="max-w-md mx-auto mt-4 sm:mt-6">
        <div className="flex items-center gap-3 mb-5">
          <FiMapPin className="text-pink-400 flex-shrink-0" size={20} />
          <h1 className="text-xl sm:text-2xl font-bold text-white">Shipping Details</h1>
        </div>

        <div className="card p-5 sm:p-8">
          <form onSubmit={submitHandler} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">Street Address</label>
              <input type="text" className="w-full px-4 py-2.5 rounded-lg text-sm" placeholder="123 Main St" value={address} onChange={(e) => setAddress(e.target.value)} required />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1.5">City</label>
                <input type="text" className="w-full px-3 py-2.5 rounded-lg text-sm" placeholder="New York" value={city} onChange={(e) => setCity(e.target.value)} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1.5">Postal Code</label>
                <input type="text" className="w-full px-3 py-2.5 rounded-lg text-sm" placeholder="10001" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">Country</label>
              <input type="text" className="w-full px-4 py-2.5 rounded-lg text-sm" placeholder="United States" value={country} onChange={(e) => setCountry(e.target.value)} required />
            </div>

            <div className="h-px bg-[#2a2a3a]" />

            <div>
              <div className="flex items-center gap-2 mb-3">
                <FiCreditCard className="text-pink-400" size={15} />
                <label className="text-sm font-medium text-gray-400">Payment Method</label>
              </div>
              <label className="flex items-center gap-3 p-4 rounded-lg border border-[#2a2a3a] hover:border-pink-500/40 cursor-pointer transition-colors bg-[#111118]">
                <input type="radio" name="paymentMethod" value="PayPal" checked={paymentMethod === "PayPal"} onChange={(e) => setPaymentMethod(e.target.value)} className="accent-pink-500" />
                <div>
                  <span className="text-white font-medium text-sm">PayPal</span>
                  <p className="text-xs text-gray-500 mt-0.5">Pay securely with PayPal or credit card</p>
                </div>
              </label>
            </div>

            <button type="submit" className="btn-primary w-full py-3 text-sm">
              Continue to Review →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Shipping;
