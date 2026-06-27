import { useState, useEffect } from "react";
import AdminMenu from "./AdminMenu";
import { useNavigate, useParams } from "react-router-dom";
import {
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetProductByIdQuery,
  useUploadProductImageMutation,
} from "../../redux/api/productApiSlice";
import { useFetchCategoriesQuery } from "../../redux/api/categoryApiSlice";
import { toast } from "react-toastify";
import { FiUploadCloud, FiTrash2 } from "react-icons/fi";
import Loader from "../../components/Loader";

const AdminProductUpdate = () => {
  const { _id } = useParams();
  const { data: productData } = useGetProductByIdQuery(_id);
  const navigate = useNavigate();
  const { data: categories = [] } = useFetchCategoriesQuery();

  const [imagePath, setImagePath]       = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [name, setName]                 = useState("");
  const [description, setDescription]  = useState("");
  const [price, setPrice]               = useState("");
  const [category, setCategory]         = useState("");
  const [quantity, setQuantity]         = useState("");
  const [brand, setBrand]               = useState("");
  const [stock, setStock]               = useState("");
  const [uploading, setUploading]       = useState(false);

  const [uploadProductImage]            = useUploadProductImageMutation();
  const [updateProduct, { isLoading: updating }] = useUpdateProductMutation();
  const [deleteProduct]                 = useDeleteProductMutation();

  // Populate form when product loads
  useEffect(() => {
    if (productData?._id) {
      setName(productData.name);
      setDescription(productData.description);
      setPrice(productData.price);
      setCategory(productData.category?._id || productData.category);
      setQuantity(productData.quantity);
      setBrand(productData.brand);
      setStock(productData.countInStock);
      setImagePath(productData.image);
      setImagePreview(productData.image);
    }
  }, [productData]);

  // Upload new image
  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImagePreview(URL.createObjectURL(file));
    const formData = new FormData();
    formData.append("image", file);
    setUploading(true);
    try {
      const res = await uploadProductImage(formData).unwrap();
      setImagePath(res.image);
      toast.success("Image uploaded!");
    } catch (err) {
      toast.error(err?.data?.message || "Image upload failed");
    }
    setUploading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name",         name);
      formData.append("description",  description);
      formData.append("price",        price);
      formData.append("category",     category);
      formData.append("quantity",     quantity);
      formData.append("brand",        brand);
      formData.append("countInStock", stock);
      formData.append("image",        imagePath);

      const result = await updateProduct({ productId: _id, formData }).unwrap();
      toast.success(`"${result.name}" updated!`);
      navigate("/admin/allproductslist");
    } catch (err) {
      toast.error(err?.data?.message || "Update failed");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this product permanently?")) return;
    try {
      const result = await deleteProduct(_id).unwrap();
      toast.success(`"${result.name}" deleted`);
      navigate("/admin/allproductslist");
    } catch (err) {
      toast.error(err?.data?.message || "Delete failed");
    }
  };

  if (!productData) {
    return (
      <div className="page-container flex justify-center py-20">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="page-container fade-in">
      <AdminMenu />
      <div className="max-w-2xl mx-auto">
        <h1 className="text-xl sm:text-2xl font-bold text-white mb-6">Edit Product</h1>

        {/* Image */}
        <div className="card p-6 mb-5">
          {imagePreview && (
            <div className="mb-4 rounded-xl overflow-hidden">
              <img src={imagePreview} alt="product" className="w-full max-h-56 object-cover" />
            </div>
          )}
          <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-[#2a2a3a] hover:border-pink-500/50 rounded-xl py-6 cursor-pointer transition-colors">
            {uploading ? (
              <Loader size="sm" />
            ) : (
              <>
                <FiUploadCloud size={28} className="text-gray-500" />
                <span className="text-sm text-gray-400">Click to change image</span>
              </>
            )}
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={uploadFileHandler}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>

        {/* Form */}
        <div className="card p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Product Name"   type="text"   value={name}     onChange={setName}     />
              <FormField label="Price ($)"      type="number" value={price}    onChange={setPrice}    />
              <FormField label="Quantity"       type="number" value={quantity} onChange={setQuantity} />
              <FormField label="Brand"          type="text"   value={brand}    onChange={setBrand}    />
              <FormField label="Count In Stock" type="number" value={stock}    onChange={setStock}    />
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1.5">Category</label>
                <select
                  className="w-full px-3 py-2.5 rounded-lg text-sm"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Select category</option>
                  {categories.map((c) => (
                    <option key={c._id} value={c._id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">Description</label>
              <textarea
                className="w-full px-3 py-2.5 rounded-lg text-sm resize-none"
                rows="4"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={updating || uploading}
                className="btn-primary flex-1 py-3 text-sm"
              >
                {updating ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader size="sm" /> Saving...
                  </span>
                ) : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="flex-1 flex items-center justify-center gap-2 py-3 text-sm rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all"
              >
                <FiTrash2 size={14} /> Delete Product
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const FormField = ({ label, type, value, onChange }) => (
  <div>
    <label className="block text-sm font-medium text-gray-400 mb-1.5">{label}</label>
    <input
      type={type}
      className="w-full px-3 py-2.5 rounded-lg text-sm"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

export default AdminProductUpdate;
