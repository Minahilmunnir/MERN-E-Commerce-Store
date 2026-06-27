import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  useGetProductDetailsQuery,
  useCreateReviewMutation,
} from "../../redux/api/productApiSlice";
import Loader from "../../components/Loader";
import Message from "../../components/Message";
import { FaBox, FaClock, FaShoppingCart, FaStar, FaStore, FaMinus, FaPlus } from "react-icons/fa";
import moment from "moment";
import HeartIcon from "./HeartIcon";
import Ratings from "./Ratings";
import ProductTabs from "./ProductTabs";
import { addToCart } from "../../redux/features/cart/cartSlice";
import SEO from "../../components/SEO";
import { getProductSchema, getBreadcrumbSchema } from "../../utils/structuredData";

const ProductDetails = () => {
  const { id: productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const { data: product, isLoading, refetch, error } = useGetProductDetailsQuery(productId);
  const { userInfo } = useSelector((state) => state.auth);
  const [createReview, { isLoading: loadingProductReview }] = useCreateReviewMutation();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await createReview({ productId, rating, comment }).unwrap();
      refetch();
      toast.success("Review submitted!");
      setRating(0);
      setComment("");
    } catch (error) {
      toast.error(error?.data?.message || error.message);
    }
  };

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate("/cart");
  };

  return (
    <div className="page-container fade-in">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-pink-400 transition-colors mb-6">
        ← Back to Home
      </Link>

      {isLoading ? (
        <div className="flex justify-center py-20"><Loader size="lg" /></div>
      ) : error ? (
        <Message variant="danger">
          {error?.data?.message || error?.error || `Failed to load product (${error?.status})`}
        </Message>
      ) : (
        <>
          <SEO
            title={product.name}
            description={product.description?.slice(0, 160) || `Buy ${product.name} at the best price on ShopX. ${product.brand} product with ${product.numReviews} reviews.`}
            keywords={`${product.name}, ${product.brand}, buy online, ShopX, ${product.category}`}
            image={product.image}
            url={`https://shopx.com/product/${product._id}`}
            type="product"
            structuredData={[
              getProductSchema(product),
              getBreadcrumbSchema([
                { name: "Home", path: "/" },
                { name: "Shop", path: "/shop" },
                { name: product.name, path: `/product/${product._id}` },
              ]),
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
            {/* Image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden bg-[#16161f] w-full" style={{ aspectRatio: "1/1" }}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-3 right-3">
                <HeartIcon product={product} />
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <span className="badge badge-pink text-xs w-fit mb-2">{product.brand}</span>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">{product.name}</h1>

              <div className="flex items-center gap-3 mb-4">
                <Ratings value={product.rating} />
                <span className="text-sm text-gray-500">{product.numReviews} reviews</span>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-5">{product.description}</p>

              <div className="text-3xl sm:text-4xl font-black text-pink-400 mb-5">${product.price}</div>

              {/* Details grid */}
              <div className="grid grid-cols-2 gap-2 mb-5">
                {[
                  { icon: <FaStore size={12} />, label: "Brand", value: product.brand },
                  { icon: <FaClock size={12} />, label: "Added", value: moment(product.createdAt).fromNow() },
                  { icon: <FaStar size={12} />, label: "Reviews", value: product.numReviews },
                  { icon: <FaBox size={12} />, label: "In Stock", value: product.countInStock },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-xs text-gray-400 bg-[#16161f] rounded-lg px-3 py-2">
                    <span className="text-pink-500">{item.icon}</span>
                    <span className="text-gray-600">{item.label}:</span>
                    <span className="text-white font-medium truncate">{item.value}</span>
                  </div>
                ))}
              </div>

              {/* Qty + Add to cart */}
              {product.countInStock > 0 ? (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="flex items-center justify-center gap-2 bg-[#16161f] rounded-lg p-1 border border-[#2a2a3a] self-start">
                    <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-9 h-9 flex items-center justify-center rounded-md text-gray-400 hover:text-white hover:bg-[#1e1e2a] transition-all">
                      <FaMinus size={10} />
                    </button>
                    <span className="w-10 text-center font-semibold text-white text-sm">{qty}</span>
                    <button onClick={() => setQty(Math.min(product.countInStock, qty + 1))} className="w-9 h-9 flex items-center justify-center rounded-md text-gray-400 hover:text-white hover:bg-[#1e1e2a] transition-all">
                      <FaPlus size={10} />
                    </button>
                  </div>
                  <button onClick={addToCartHandler} className="btn-primary flex-1 flex items-center justify-center gap-2 py-3 text-sm">
                    <FaShoppingCart size={15} /> Add to Cart
                  </button>
                </div>
              ) : (
                <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm font-medium text-center">
                  Out of Stock
                </div>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-10 sm:mt-14">
            <ProductTabs
              loadingProductReview={loadingProductReview}
              userInfo={userInfo}
              submitHandler={submitHandler}
              rating={rating}
              setRating={setRating}
              comment={comment}
              setComment={setComment}
              product={product}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default ProductDetails;
