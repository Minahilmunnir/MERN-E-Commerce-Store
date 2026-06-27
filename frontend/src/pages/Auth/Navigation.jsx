import { useState } from "react";
import {
  AiOutlineHome,
  AiOutlineShopping,
  AiOutlineLogin,
  AiOutlineUserAdd,
  AiOutlineShoppingCart,
} from "react-icons/ai";
import {
  FaHeart,
  FaChevronUp,
  FaChevronDown,
  FaUser,
  FaSignOutAlt,
  FaTachometerAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useLogoutMutation } from "../../redux/api/usersApiSlice";
import { logout } from "../../redux/features/auth/authSlice";
import FavoritesCount from "../Products/FavoritesCount";

const Navigation = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const location = useLocation();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };

  const cartCount = cartItems.reduce((a, c) => a + c.qty, 0);
  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* ── Desktop Sidebar ── */}
      <div
        id="navigation-container"
        style={{ zIndex: 9999 }}
        className="fixed top-0 left-0 h-screen hidden md:flex flex-col justify-between py-6 px-3 bg-[#0d0d14] border-r border-[#2a2a3a]"
      >
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <span className="nav-item-name ml-3 font-bold text-lg gradient-text">ShopX</span>
        </div>

        {/* Links */}
        <div className="flex flex-col space-y-1 flex-1">
          <NavItem to="/" icon={<AiOutlineHome size={22} />} label="Home" active={isActive("/")} />
          <NavItem to="/shop" icon={<AiOutlineShopping size={22} />} label="Shop" active={isActive("/shop")} />

          <Link
            to="/cart"
            className={`flex items-center px-3 py-3 rounded-lg transition-all duration-200
              ${isActive("/cart") ? "bg-pink-500/20 text-pink-400" : "text-gray-400 hover:bg-[#1e1e2a] hover:text-white"}`}
          >
            <div className="relative flex-shrink-0">
              <AiOutlineShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 flex items-center justify-center text-[10px] font-bold bg-pink-500 text-white rounded-full">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="nav-item-name ml-3 text-sm font-medium">Cart</span>
          </Link>

          <Link
            to="/favorite"
            className={`flex items-center px-3 py-3 rounded-lg transition-all duration-200
              ${isActive("/favorite") ? "bg-pink-500/20 text-pink-400" : "text-gray-400 hover:bg-[#1e1e2a] hover:text-white"}`}
          >
            <div className="relative flex-shrink-0">
              <FaHeart size={18} />
              <FavoritesCount />
            </div>
            <span className="nav-item-name ml-3 text-sm font-medium">Favorites</span>
          </Link>
        </div>

        {/* User */}
        <div className="mt-auto">
          {userInfo ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center w-full px-3 py-3 rounded-lg hover:bg-[#1e1e2a] transition-all duration-200 text-gray-300"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center flex-shrink-0 text-white font-semibold text-sm">
                  {userInfo.username?.charAt(0).toUpperCase()}
                </div>
                <div className="nav-item-name ml-3 flex items-center justify-between flex-1 min-w-0">
                  <span className="text-sm font-medium truncate">{userInfo.username}</span>
                  {dropdownOpen ? <FaChevronUp size={10} className="ml-1 flex-shrink-0" /> : <FaChevronDown size={10} className="ml-1 flex-shrink-0" />}
                </div>
              </button>

              {dropdownOpen && (
                <div className="absolute bottom-full left-0 mb-2 w-52 bg-[#1a1a26] border border-[#2a2a3a] rounded-xl shadow-2xl overflow-hidden fade-in">
                  {userInfo.isAdmin && (
                    <>
                      <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-[#2a2a3a]">Admin</div>
                      <DropdownLink to="/admin/dashboard" icon={<FaTachometerAlt size={13} />} label="Dashboard" onClick={() => setDropdownOpen(false)} />
                      <DropdownLink to="/admin/productlist" icon={<AiOutlineShopping size={13} />} label="Products" onClick={() => setDropdownOpen(false)} />
                      <DropdownLink to="/admin/categorylist" icon={<AiOutlineShopping size={13} />} label="Categories" onClick={() => setDropdownOpen(false)} />
                      <DropdownLink to="/admin/orderlist" icon={<AiOutlineShopping size={13} />} label="Orders" onClick={() => setDropdownOpen(false)} />
                      <DropdownLink to="/admin/userlist" icon={<AiOutlineShopping size={13} />} label="Users" onClick={() => setDropdownOpen(false)} />
                      <div className="border-t border-[#2a2a3a]" />
                    </>
                  )}
                  <DropdownLink to="/profile" icon={<FaUser size={13} />} label="Profile" onClick={() => setDropdownOpen(false)} />
                  <button
                    onClick={logoutHandler}
                    className="flex items-center w-full px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <FaSignOutAlt size={13} className="mr-3" /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col space-y-1">
              <NavItem to="/login" icon={<AiOutlineLogin size={22} />} label="Login" active={isActive("/login")} />
              <NavItem to="/register" icon={<AiOutlineUserAdd size={22} />} label="Register" active={isActive("/register")} />
            </div>
          )}
        </div>
      </div>

      {/* ── Mobile Top Bar ── */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-14 bg-[#0d0d14] border-b border-[#2a2a3a]">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center">
            <span className="text-white font-bold text-xs">S</span>
          </div>
          <span className="font-bold text-base gradient-text">ShopX</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link to="/cart" className="relative text-gray-400">
            <AiOutlineShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 flex items-center justify-center text-[9px] font-bold bg-pink-500 text-white rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
          <button onClick={() => setMobileMenuOpen(true)} className="text-gray-400 p-1">
            <FaBars size={20} />
          </button>
        </div>
      </header>

      {/* ── Mobile Drawer Menu ── */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute top-0 right-0 h-full w-72 bg-[#0d0d14] border-l border-[#2a2a3a] flex flex-col fade-in">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#2a2a3a]">
              <span className="font-bold gradient-text">Menu</span>
              <button onClick={() => setMobileMenuOpen(false)} className="text-gray-400 p-1">
                <FaTimes size={18} />
              </button>
            </div>

            {/* User info */}
            {userInfo && (
              <div className="flex items-center gap-3 px-5 py-4 border-b border-[#2a2a3a]">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center text-white font-bold">
                  {userInfo.username?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{userInfo.username}</p>
                  <p className="text-xs text-gray-500">{userInfo.email}</p>
                </div>
              </div>
            )}

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
              <MobileNavItem to="/" label="Home" icon={<AiOutlineHome size={18} />} active={isActive("/")} onClick={() => setMobileMenuOpen(false)} />
              <MobileNavItem to="/shop" label="Shop" icon={<AiOutlineShopping size={18} />} active={isActive("/shop")} onClick={() => setMobileMenuOpen(false)} />
              <MobileNavItem to="/favorite" label="Favorites" icon={<FaHeart size={16} />} active={isActive("/favorite")} onClick={() => setMobileMenuOpen(false)} />
              <MobileNavItem to="/cart" label={`Cart (${cartCount})`} icon={<AiOutlineShoppingCart size={18} />} active={isActive("/cart")} onClick={() => setMobileMenuOpen(false)} />

              {userInfo && (
                <>
                  <div className="h-px bg-[#2a2a3a] my-2" />
                  <MobileNavItem to="/profile" label="Profile" icon={<FaUser size={15} />} active={isActive("/profile")} onClick={() => setMobileMenuOpen(false)} />
                  <MobileNavItem to="/user-orders" label="My Orders" icon={<FaTachometerAlt size={15} />} active={isActive("/user-orders")} onClick={() => setMobileMenuOpen(false)} />
                </>
              )}

              {userInfo?.isAdmin && (
                <>
                  <div className="h-px bg-[#2a2a3a] my-2" />
                  <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider px-3 py-1">Admin</p>
                  <MobileNavItem to="/admin/dashboard" label="Dashboard" icon={<FaTachometerAlt size={15} />} active={isActive("/admin/dashboard")} onClick={() => setMobileMenuOpen(false)} />
                  <MobileNavItem to="/admin/productlist" label="Add Product" icon={<AiOutlineShopping size={15} />} active={false} onClick={() => setMobileMenuOpen(false)} />
                  <MobileNavItem to="/admin/allproductslist" label="All Products" icon={<AiOutlineShopping size={15} />} active={false} onClick={() => setMobileMenuOpen(false)} />
                  <MobileNavItem to="/admin/orderlist" label="Orders" icon={<AiOutlineShopping size={15} />} active={false} onClick={() => setMobileMenuOpen(false)} />
                  <MobileNavItem to="/admin/userlist" label="Users" icon={<AiOutlineShopping size={15} />} active={false} onClick={() => setMobileMenuOpen(false)} />
                </>
              )}

              {!userInfo && (
                <>
                  <div className="h-px bg-[#2a2a3a] my-2" />
                  <MobileNavItem to="/login" label="Sign In" icon={<AiOutlineLogin size={18} />} active={isActive("/login")} onClick={() => setMobileMenuOpen(false)} />
                  <MobileNavItem to="/register" label="Register" icon={<AiOutlineUserAdd size={18} />} active={isActive("/register")} onClick={() => setMobileMenuOpen(false)} />
                </>
              )}
            </nav>

            {/* Logout */}
            {userInfo && (
              <div className="px-3 py-4 border-t border-[#2a2a3a]">
                <button
                  onClick={() => { logoutHandler(); setMobileMenuOpen(false); }}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <FaSignOutAlt size={15} /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Mobile Bottom Nav ── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around px-2 h-16 bg-[#0d0d14] border-t border-[#2a2a3a]">
        <BottomNavItem to="/" icon={<AiOutlineHome size={22} />} label="Home" active={isActive("/")} />
        <BottomNavItem to="/shop" icon={<AiOutlineShopping size={22} />} label="Shop" active={isActive("/shop")} />
        <BottomNavItem to="/cart" icon={<AiOutlineShoppingCart size={22} />} label="Cart" active={isActive("/cart")} badge={cartCount} />
        <BottomNavItem to="/favorite" icon={<FaHeart size={20} />} label="Saved" active={isActive("/favorite")} />
        <BottomNavItem to="/profile" icon={<FaUser size={18} />} label="Account" active={isActive("/profile") || isActive("/user-orders")} />
      </nav>
    </>
  );
};

const NavItem = ({ to, icon, label, active }) => (
  <Link
    to={to}
    className={`flex items-center px-3 py-3 rounded-lg transition-all duration-200
      ${active ? "bg-pink-500/20 text-pink-400" : "text-gray-400 hover:bg-[#1e1e2a] hover:text-white"}`}
  >
    <span className="flex-shrink-0">{icon}</span>
    <span className="nav-item-name ml-3 text-sm font-medium">{label}</span>
  </Link>
);

const DropdownLink = ({ to, icon, label, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="flex items-center px-4 py-3 text-sm text-gray-300 hover:bg-[#252535] hover:text-white transition-colors"
  >
    <span className="mr-3 text-gray-500">{icon}</span>
    {label}
  </Link>
);

const MobileNavItem = ({ to, icon, label, active, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
      ${active ? "bg-pink-500/15 text-pink-400" : "text-gray-400 hover:bg-[#1e1e2a] hover:text-white"}`}
  >
    {icon} {label}
  </Link>
);

const BottomNavItem = ({ to, icon, label, active, badge }) => (
  <Link
    to={to}
    className={`flex flex-col items-center justify-center gap-0.5 flex-1 py-1 transition-colors relative
      ${active ? "text-pink-400" : "text-gray-500"}`}
  >
    <div className="relative">
      {icon}
      {badge > 0 && (
        <span className="absolute -top-1.5 -right-1.5 w-4 h-4 flex items-center justify-center text-[9px] font-bold bg-pink-500 text-white rounded-full">
          {badge}
        </span>
      )}
    </div>
    <span className="text-[10px] font-medium">{label}</span>
  </Link>
);

export default Navigation;
