import { useState } from "react";
import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useFetchCategoriesQuery,
} from "../../redux/api/categoryApiSlice";
import { toast } from "react-toastify";
import AdminMenu from "./AdminMenu";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import Loader from "../../components/Loader";

const CategoryList = () => {
  const { data: categories, isLoading } = useFetchCategoriesQuery();
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) { toast.error("Category name is required"); return; }
    try {
      const result = await createCategory({ name }).unwrap();
      if (result.error) { toast.error(result.error); return; }
      setName("");
      toast.success(`"${result.name}" created`);
    } catch { toast.error("Failed to create category"); }
  };

  const handleUpdate = async (id) => {
    if (!editingName.trim()) { toast.error("Name required"); return; }
    try {
      const result = await updateCategory({ categoryId: id, updatedCategory: { name: editingName } }).unwrap();
      if (result.error) { toast.error(result.error); return; }
      toast.success(`Updated to "${result.name}"`);
      setEditingId(null);
    } catch { toast.error("Update failed"); }
  };

  const handleDelete = async (id, catName) => {
    if (!window.confirm(`Delete "${catName}"?`)) return;
    try {
      const result = await deleteCategory(id).unwrap();
      toast.success(`"${result.name}" deleted`);
    } catch { toast.error("Delete failed"); }
  };

  return (
    <div className="page-container fade-in">
      <AdminMenu />
      <div className="max-w-lg mx-auto">
        <h1 className="text-xl sm:text-2xl font-bold text-white mb-6">Manage Categories</h1>

        {/* Create */}
        <div className="card p-5 sm:p-6 mb-5">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Add New</h2>
          <form onSubmit={handleCreate} className="flex gap-2 sm:gap-3">
            <input
              type="text"
              className="flex-1 px-3 sm:px-4 py-2.5 rounded-lg text-sm"
              placeholder="Category name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button type="submit" className="btn-primary flex items-center gap-1.5 px-4 py-2.5 text-sm whitespace-nowrap">
              <FiPlus size={15} /> Add
            </button>
          </form>
        </div>

        {/* List */}
        <div className="card overflow-hidden">
          <div className="p-4 border-b border-[#2a2a3a]">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Categories ({categories?.length || 0})
            </h2>
          </div>
          {isLoading ? (
            <div className="p-8 flex justify-center"><Loader /></div>
          ) : categories?.length === 0 ? (
            <p className="text-center text-gray-500 py-10 text-sm">No categories yet</p>
          ) : (
            <ul className="divide-y divide-[#2a2a3a]/50">
              {categories?.map((cat) => (
                <li key={cat._id} className="flex items-center gap-2 px-4 py-3">
                  {editingId === cat._id ? (
                    <>
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        className="flex-1 px-3 py-1.5 rounded-lg text-sm"
                        autoFocus
                      />
                      <button onClick={() => handleUpdate(cat._id)} className="text-xs px-2.5 py-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg hover:bg-emerald-500/30 transition-colors whitespace-nowrap">Save</button>
                      <button onClick={() => setEditingId(null)} className="text-xs px-2.5 py-1.5 bg-[#1e1e2a] text-gray-400 rounded-lg hover:text-white transition-colors whitespace-nowrap">Cancel</button>
                    </>
                  ) : (
                    <>
                      <span className="flex-1 text-sm text-white">{cat.name}</span>
                      <button onClick={() => { setEditingId(cat._id); setEditingName(cat.name); }} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10 transition-all">
                        <FiEdit2 size={13} />
                      </button>
                      <button onClick={() => handleDelete(cat._id, cat.name)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all">
                        <FiTrash2 size={13} />
                      </button>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryList;
