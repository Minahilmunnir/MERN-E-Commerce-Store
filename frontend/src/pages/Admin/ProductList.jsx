import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  useCreateProductMutation,
  useUploadProductImageMutation,
} from "../../redux/api/productApiSlice";
import { useFetchCategoriesQuery } from "../../redux/api/categoryApiSlice";
import { toast } from "react-toastify";
import AdminMenu from "./AdminMenu";
import { FiUploadCloud } from "react-icons/fi";
import Loader from "../../components/Loader";

const ProductList = () => {
  const [imagePath, setImagePath] = useState("");   // path returned by server e.g. /uploads/image-xxx.jpg
  const [imagePreview, setImagePreview] = useState(null); // local preview URL
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [brand, setBrand] = useState("");
  const [stock, setStock] = useState("");
  const [uploading, setUploading] = useState(false);

  const navigate = useNavigate();
  const [uploadProductImage] = useUploadProductImageMutation();
  const [createProduct, { isLoading: creating }] = useCreateProductMutation();
  const { data: categories } = useFetchCategoriesQuery();

  // ── Image upload ─────────────────────────────────────────────────
  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Show local preview immediately
    setImagePreview(URL.createObjectURL(file));

    const formData = new FormData();
    formData.append("image", file);
    setUploading(true);
    try {
      const res = await uploadProductImage(formData).unwrap();
      setImagePath(res.image);          // e.g. "/uploads/image-1234567890.jpg"
      toast.success("Image uploaded!");
    } catch (err) {
      toast.error(err?.data?.message || "Image upload failed");
      setImagePreview(null);
    }
    setUploading(false);
  };

  // ── Create product ────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imagePath) {
      toast.error("Please upload an image first");
      return;
    }
    if (!category) {
      toast.error("Please select a category");
      return;
    }

    try {
      // Backend uses express-formidable → send as FormData
      const productData = new FormData();
      productData.append("name",         name);
      productData.append("description",  description);
      productData.append("price",        price);
      productData.append("category",     category);
      productData.append("quantity",     quantity);
      productData.append("brand",        brand);
      productData.append("countInStock", stock);
      productData.append("image",        imagePath);  // server path, not file

      const result = await createProduct(productData).unwrap();

      if (result?.error) {
        toast.error(result.error);
      } else {
        toast.success(`"${result.name}" created successfully!`);
        navigate("/admin/allproductslist");
      }
    } catch (err) {
      console.error(err);
      toast.error(err?.data?.message || err?.message || "Product creation failed");
    }
  };

  return (
    <div className="page-container fade-in">
      <AdminMenu />
      <div className="max-w-2xl mx-auto">
        <h1 className="text-xl sm:text-2xl font-bold text-white mb-6">Create Product</h1>

        {/* Image Upload */}
        <div className="card p-6 mb-5">
          {imagePreview && (
            <div className="mb-4 rounded-xl overflow-hidden">
              <img src={imagePreview} alt="preview" className="w-full max-h-56 object-cover" />
            </div>
          )}
          <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-[#2a2a3a] hover:border-pink-500/50 rounded-xl py-8 cursor-pointer transition-colors">
            {uploading ? (
              <Loader size="sm" />
            ) : (
              <>
                <FiUploadCloud size={32} className="text-gray-500" />
                <span className="text-sm text-gray-400">
                  {imagePath ? "✓ Image uploaded — click to change" : "Click to upload product image"}
                </span>
                <span className="text-xs text-gray-600">JPG, PNG, WebP accepted</span>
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

        {/* Product Form */}
        <div className="card p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Product Name"  type="text"   value={name}     onChange={setName}     placeholder="e.g. Nike Air Max" required />
              <FormField label="Price ($)"     type="number" value={price}    onChange={setPrice}    placeholder="e.g. 99.99"        required />
              <FormField label="Quantity"      type="number" value={quantity} onChange={setQuantity} placeholder="e.g. 50"           required />
              <FormField label="Brand"         type="text"   value={brand}    onChange={setBrand}    placeholder="e.g. Nike"         required />
              <FormField label="Count In Stock" type="number" value={stock}   onChange={setStock}    placeholder="e.g. 50"           required />

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1.5">
                  Category <span className="text-red-400">*</span>
                </label>
                <select
                  className="w-full px-3 py-2.5 rounded-lg text-sm"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                >
                  <option value="">Select category</option>
                  {categories?.map((c) => (
                    <option key={c._id} value={c._id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">
                Description <span className="text-red-400">*</span>
              </label>
              <textarea
                className="w-full px-3 py-2.5 rounded-lg text-sm resize-none"
                rows="4"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the product..."
                required
              />
            </div>

            <button
              type="submit"
              disabled={creating || uploading || !imagePath}
              className="btn-primary w-full py-3 text-sm"
            >
              {creating ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader size="sm" /> Creating...
                </span>
              ) : "Create Product"}
            </button>

            {!imagePath && (
              <p className="text-xs text-amber-400 text-center">
                ⚠ Upload an image before submitting
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

const FormField = ({ label, type, value, onChange, placeholder, required }) => (
  <div>
    <label className="block text-sm font-medium text-gray-400 mb-1.5">
      {label} {required && <span className="text-red-400">*</span>}
    </label>
    <input
      type={type}
      className="w-full px-3 py-2.5 rounded-lg text-sm"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
    />
  </div>
);

export default ProductList;
