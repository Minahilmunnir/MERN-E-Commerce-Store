import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import Loader from "../../components/Loader";
import { useProfileMutation } from "../../redux/api/usersApiSlice";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { Link } from "react-router-dom";
import { AiOutlineUser, AiOutlineMail, AiOutlineLock } from "react-icons/ai";
import { FaBoxOpen } from "react-icons/fa";
import SEO from "../../components/SEO";

const Profile = () => {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { userInfo } = useSelector((state) => state.auth);
  const [updateProfile, { isLoading: loadingUpdateProfile }] = useProfileMutation();
  const dispatch = useDispatch();

  useEffect(() => {
    setUserName(userInfo.username);
    setEmail(userInfo.email);
  }, [userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) { toast.error("Passwords do not match"); return; }
    try {
      const res = await updateProfile({ _id: userInfo._id, username, email, password }).unwrap();
      dispatch(setCredentials({ ...res }));
      toast.success("Profile updated!");
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <div className="page-container fade-in">
      <SEO
        title="My Profile"
        description="Manage your ShopX profile. Update your name, email and password."
        keywords="profile, account settings, ShopX"
        url="https://shopx.com/profile"
        noindex={true}
      />
      <div className="max-w-md mx-auto">
        {/* Avatar */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-pink-500/30 mb-3">
            {userInfo.username?.charAt(0).toUpperCase()}
          </div>
          <h1 className="text-lg sm:text-xl font-bold text-white">{userInfo.username}</h1>
          <p className="text-gray-500 text-sm">{userInfo.email}</p>
          {userInfo.isAdmin && <span className="badge badge-pink mt-2">Admin</span>}
        </div>

        <div className="card p-5 sm:p-8">
          <h2 className="text-base sm:text-lg font-bold text-white mb-5">Update Profile</h2>
          <form onSubmit={submitHandler} className="space-y-4">
            <InputField icon={<AiOutlineUser />} label="Name" type="text" value={username} onChange={setUserName} placeholder="Your name" />
            <InputField icon={<AiOutlineMail />} label="Email" type="email" value={email} onChange={setEmail} placeholder="your@email.com" />
            <InputField icon={<AiOutlineLock />} label="New Password" type="password" value={password} onChange={setPassword} placeholder="Leave blank to keep current" />
            <InputField icon={<AiOutlineLock />} label="Confirm Password" type="password" value={confirmPassword} onChange={setConfirmPassword} placeholder="Confirm new password" />

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1 py-3 text-sm" disabled={loadingUpdateProfile}>
                {loadingUpdateProfile ? <Loader size="sm" /> : "Save Changes"}
              </button>
              <Link
                to="/user-orders"
                className="flex-1 flex items-center justify-center gap-2 py-3 text-sm border border-[#2a2a3a] rounded-lg text-gray-400 hover:text-white hover:border-pink-500/40 transition-all"
              >
                <FaBoxOpen size={14} /> My Orders
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const InputField = ({ icon, label, type, value, onChange, placeholder }) => (
  <div>
    <label className="block text-sm font-medium text-gray-400 mb-1.5">{label}</label>
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg">{icon}</span>
      <input
        type={type}
        className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  </div>
);

export default Profile;
