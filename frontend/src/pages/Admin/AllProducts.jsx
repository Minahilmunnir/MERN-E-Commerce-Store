import { Link } from "react-router-dom";
import moment from "moment";
import { useAllProductsQuery } from "../../redux/api/productApiSlice";
import AdminMenu from "./AdminMenu";
import Loader from "../../components/Loader";
import { FiEdit } from "react-icons/fi";

const AllProducts = () => {
  const { data: products, isLoading, isError } = useAllProductsQuery();

  if (isLoading) return <div className="page-container flex justify-center py-20"><Loader size="lg" /></div>;
  if (isError) return <div className="page-container text-red-400">Error loading products.</div>;

  return (
    <div className="page-container fade-in">
      <AdminMenu />
      <h1 className="text-xl sm:text-2xl font-bold text-white mb-6">
        All Products <span className="text-gray-500 font-normal text-base ml-1">({products.length})</span>
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product._id} className="card flex gap-3 p-3 sm:p-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl flex-shrink-0"
            />
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <h5 className="text-sm font-semibold text-white truncate">{product.name}</h5>
                <p className="text-xs text-gray-500 mt-0.5">{moment(product.createdAt).format("MMM D, YYYY")}</p>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{product.description?.substring(0, 80)}...</p>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="font-bold text-pink-400 text-sm">${product.price}</span>
                <Link
                  to={`/admin/product/update/${product._id}`}
                  className="flex items-center gap-1.5 text-xs font-medium text-pink-400 hover:text-pink-300 transition-colors bg-pink-500/10 hover:bg-pink-500/20 px-3 py-1.5 rounded-lg"
                >
                  <FiEdit size={12} /> Edit
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllProducts;
