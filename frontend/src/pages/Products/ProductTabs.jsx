import { useState } from "react";
import { Link } from "react-router-dom";
import Ratings from "./Ratings";
import { useGetTopProductsQuery } from "../../redux/api/productApiSlice";
import SmallProduct from "./SmallProduct";
import Loader from "../../components/Loader";
import { FaStar } from "react-icons/fa";

const tabs = ["Write Review", "All Reviews", "Related"];

const ProductTabs = ({
  loadingProductReview,
  userInfo,
  submitHandler,
  rating,
  setRating,
  comment,
  setComment,
  product,
}) => {
  const { data, isLoading } = useGetTopProductsQuery();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      {/* Tabs — scrollable on mobile */}
      <div className="flex gap-1 mb-6 border-b border-[#2a2a3a] overflow-x-auto no-scrollbar">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`px-4 sm:px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-all border-b-2 -mb-px flex-shrink-0 ${
              activeTab === i
                ? "border-pink-500 text-pink-400"
                : "border-transparent text-gray-500 hover:text-gray-300"
            }`}
          >
            {tab}
            {tab === "All Reviews" && (
              <span className="ml-1.5 text-xs bg-[#1e1e2a] px-1.5 py-0.5 rounded-full">
                {product.reviews.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Write Review */}
      {activeTab === 0 && (
        <div className="w-full max-w-lg fade-in">
          {userInfo ? (
            <form onSubmit={submitHandler} className="card p-5 sm:p-6 space-y-4">
              <h3 className="font-semibold text-white">Share your experience</h3>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Your Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} type="button" onClick={() => setRating(star)} className="transition-transform active:scale-90">
                      <FaStar size={26} className={star <= rating ? "text-yellow-400" : "text-gray-700"} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Comment</label>
                <textarea
                  rows="4"
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg text-sm resize-none"
                  placeholder="Tell us what you think..."
                />
              </div>
              <button type="submit" disabled={loadingProductReview || !rating} className="btn-primary w-full py-3 text-sm">
                {loadingProductReview ? <Loader size="sm" /> : "Submit Review"}
              </button>
            </form>
          ) : (
            <div className="card p-8 text-center">
              <FaStar size={32} className="text-yellow-400/30 mx-auto mb-3" />
              <p className="text-gray-500 mb-4 text-sm">Sign in to write a review</p>
              <Link to="/login" className="btn-primary px-6 py-2 text-sm">Sign In</Link>
            </div>
          )}
        </div>
      )}

      {/* All Reviews */}
      {activeTab === 1 && (
        <div className="w-full max-w-2xl space-y-3 fade-in">
          {product.reviews.length === 0 ? (
            <div className="card p-10 text-center text-gray-500 text-sm">No reviews yet. Be the first!</div>
          ) : (
            product.reviews.map((review) => (
              <div key={review._id} className="card p-4 sm:p-5">
                <div className="flex flex-col xs:flex-row xs:items-start xs:justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center text-white font-semibold text-xs flex-shrink-0">
                      {review.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{review.name}</p>
                      <p className="text-xs text-gray-600">{review.createdAt?.substring(0, 10)}</p>
                    </div>
                  </div>
                  <Ratings value={review.rating} />
                </div>
                <p className="text-sm text-gray-400 mt-2 xs:ml-11">{review.comment}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* Related */}
      {activeTab === 2 && (
        <div className="fade-in">
          {isLoading ? <Loader /> : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {data?.map((p) => (
                <SmallProduct key={p._id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductTabs;
