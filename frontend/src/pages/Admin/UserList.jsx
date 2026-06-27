import { useEffect, useState } from "react";
import { FaTrash, FaEdit, FaCheck, FaTimes } from "react-icons/fa";
import Message from "../../components/Message";
import Loader from "../../components/Loader";
import {
  useDeleteUserMutation,
  useGetUsersQuery,
  useUpdateUserMutation,
} from "../../redux/api/usersApiSlice";
import { toast } from "react-toastify";
import AdminMenu from "./AdminMenu";

const UserList = () => {
  const { data: users, refetch, isLoading, error } = useGetUsersQuery();
  const [deleteUser] = useDeleteUserMutation();
  const [updateUser] = useUpdateUserMutation();
  const [editableUserId, setEditableUserId] = useState(null);
  const [editableUserName, setEditableUserName] = useState("");
  const [editableUserEmail, setEditableUserEmail] = useState("");

  useEffect(() => { refetch(); }, [refetch]);

  const deleteHandler = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try { await deleteUser(id); refetch(); }
    catch (err) { toast.error(err?.data?.message || err.error); }
  };

  const toggleEdit = (id, username, email) => {
    setEditableUserId(id);
    setEditableUserName(username);
    setEditableUserEmail(email);
  };

  const updateHandler = async (id) => {
    try {
      await updateUser({ userId: id, username: editableUserName, email: editableUserEmail });
      setEditableUserId(null);
      refetch();
      toast.success("User updated");
    } catch (err) { toast.error(err?.data?.message || err.error); }
  };

  return (
    <div className="page-container fade-in">
      <AdminMenu />
      <h1 className="text-xl sm:text-2xl font-bold text-white mb-5">
        Users <span className="text-gray-500 font-normal text-base ml-1">({users?.length || 0})</span>
      </h1>

      {isLoading ? (
        <div className="flex justify-center py-10"><Loader /></div>
      ) : error ? (
        <Message variant="danger">{error?.data?.message || error.error}</Message>
      ) : (
        <div className="card overflow-hidden">
          {/* Mobile cards view */}
          <div className="sm:hidden divide-y divide-[#2a2a3a]/50">
            {users.map((user) => (
              <div key={user._id} className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                    {user.username?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{user.username}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                  {user.isAdmin ? (
                    <span className="badge badge-pink text-xs">Admin</span>
                  ) : (
                    <button onClick={() => deleteHandler(user._id)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-500/10 text-red-400">
                      <FaTrash size={11} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>
                      {editableUserId === user._id ? (
                        <div className="flex items-center gap-2">
                          <input type="text" value={editableUserName} onChange={(e) => setEditableUserName(e.target.value)} className="px-2 py-1 rounded text-sm w-28" />
                          <button onClick={() => updateHandler(user._id)} className="w-7 h-7 flex items-center justify-center rounded bg-emerald-500/20 text-emerald-400"><FaCheck size={10} /></button>
                          <button onClick={() => setEditableUserId(null)} className="w-7 h-7 flex items-center justify-center rounded bg-[#1e1e2a] text-gray-400"><FaTimes size={10} /></button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center text-white font-semibold text-xs flex-shrink-0">
                            {user.username?.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">{user.username}</p>
                            <p className="text-xs text-gray-500 font-mono">#{user._id.slice(-6)}</p>
                          </div>
                          <button onClick={() => toggleEdit(user._id, user.username, user.email)} className="ml-1 text-gray-600 hover:text-blue-400 transition-colors">
                            <FaEdit size={12} />
                          </button>
                        </div>
                      )}
                    </td>
                    <td>
                      {editableUserId === user._id ? (
                        <input type="text" value={editableUserEmail} onChange={(e) => setEditableUserEmail(e.target.value)} className="px-2 py-1 rounded text-sm w-40" />
                      ) : (
                        <span className="text-sm text-gray-400">{user.email}</span>
                      )}
                    </td>
                    <td>
                      {user.isAdmin
                        ? <span className="badge badge-pink">Admin</span>
                        : <span className="badge" style={{ background: "rgba(255,255,255,0.05)", color: "#888" }}>User</span>}
                    </td>
                    <td className="text-right">
                      {!user.isAdmin && (
                        <button onClick={() => deleteHandler(user._id)} className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all">
                          <FaTrash size={11} />
                        </button>
                      )}
                    </td>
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

export default UserList;
