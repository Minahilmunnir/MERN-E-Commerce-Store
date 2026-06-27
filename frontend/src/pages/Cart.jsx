import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaTrash, FaMinus, FaPlus } from "react-icons/fa";
import { AiOutlineShopping } from "react-icons/ai";
import { addToCart, removeFromCart } from "../redux/features/cart/cartSlice";
import SEO from "../components/SEO";

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cartItems, itemsPrice, shippingPrice, taxPrice, totalPrice } = useSelector((state) => state.cart);

  const addToCartHandler = (product, qty) => dispatch(addToCart({ ...product, qty }));
  const removeFromCartHandler = (id) => dispatch(removeFromCart(id));
  const checkoutHandler = () => navigate("/login?redirect=/shipping");

  if (cartItems.length === 0) {
    return (
      <div className="page-container flex flex-col items-center justify-center min-h-[70vh] fade-in">
        <SEO
          title="Shopping Cart"
          description="Your ShopX shopping cart is empty. Browse our products and add items to your cart."
          keywords="shopping cart, checkout, ShopX"
          url="https://shopx.com/cart"
          noindex={true}
        />
        <AiOutlineShopping size={64} className="text-gray-700 mb-5" />
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">Your cart is empty</h2>
        <p className="text-gray-500 text-sm mb-8 text-center">Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="btn-primary px-8 py-3">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="page-container fade-in">
      <h1 className="text-xl sm:text-2xl font-bold text-white mb-6">Shopping Cart</h1>

      <SEO
        title="Shopping Cart"
        description={`You have ${cartItems.reduce((a, i) => a + i.qty, 0)} items in your cart. Total: $${totalPrice}. Complete your purchase at ShopX.`}
        keywords="shopping cart, checkout, buy online, ShopX"
        url="https://shopx.com/cart"
        noindex={true}
      />

      <div className="flex flex-col xl:flex-row gap-6">
        {/* Items */}
        <div className="flex-1 space-y-3">
          {cartItems.map((item) => (
            <div key={item._id} className="card p-3 sm:p-4 flex items-center gap-3 sm:gap-4">
              <Link to={`/product/${item._id}`} className="flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg" />
              </Link>

              <div className="flex-1 min-w-0">
                <Link to={`/product/${item._id}`} className="font-medium text-white hover:text-pink-400 transition-colors text-sm sm:text-base line-clamp-2 block">
                  {item.name}
                </Link>
                <p className="text-xs text-gray-500 mt-0.5 hidden sm:block">{item.brand}</p>
                <p className="text-pink-400 font-bold text-sm mt-1">${item.price}</p>
              </div>

              {/* Qty */}
              <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                <button
                  onClick={() => item.qty > 1 && addToCartHandler(item, item.qty - 1)}
                  disabled={item.qty <= 1}
                  className="w-7 h-7 flex items-center justify-center rounded-full bg-[#1e1e2a] text-gray-400 hover:text-white hover:bg-pink-500/20 transition-all disabled:opacity-30"
                >
                  <FaMinus size={9} />
                </button>
                <span className="w-6 text-center text-sm font-semibold text-white">{item.qty}</span>
                <button
                  onClick={() => item.qty < item.countInStock && addToCartHandler(item, item.qty + 1)}
                  disabled={item.qty >= item.countInStock}
                  className="w-7 h-7 flex items-center justify-center rounded-full bg-[#1e1e2a] text-gray-400 hover:text-white hover:bg-pink-500/20 transition-all disabled:opacity-30"
                >
                  <FaPlus size={9} />
                </button>
              </div>

              <div className="text-right flex-shrink-0">
                <p className="font-bold text-white text-sm">${(item.qty * item.price).toFixed(2)}</p>
                <button onClick={() => removeFromCartHandler(item._id)} className="mt-1 text-gray-600 hover:text-red-400 transition-colors">
                  <FaTrash size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="xl:w-72 flex-shrink-0">
          <div className="card p-5 sm:p-6 xl:sticky xl:top-6">
            <h2 className="text-base sm:text-lg font-bold text-white mb-5">Order Summary</h2>
            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</span>
                <span className="text-white font-medium">${itemsPrice}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Shipping</span>
                <span className={shippingPrice === "0.00" ? "text-emerald-400 font-medium" : "text-white font-medium"}>
                  {shippingPrice === "0.00" ? "Free" : `$${shippingPrice}`}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tax (15%)</span>
                <span className="text-white font-medium">${taxPrice}</span>
              </div>
              <div className="h-px bg-[#2a2a3a]" />
              <div className="flex justify-between">
                <span className="font-bold text-white">Total</span>
                <span className="font-bold text-pink-400 text-lg">${totalPrice}</span>
              </div>
            </div>

            {Number(itemsPrice) > 100 && (
              <div className="flex items-center gap-2 mb-4 px-3 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                <span className="text-emerald-400 text-xs font-medium">🎉 Free shipping applied!</span>
              </div>
            )}

            <button className="btn-primary w-full py-3 text-sm" onClick={checkoutHandler}>
              Proceed to Checkout
            </button>
            <Link to="/shop" className="block text-center text-sm text-gray-500 hover:text-gray-400 mt-4 transition-colors">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
