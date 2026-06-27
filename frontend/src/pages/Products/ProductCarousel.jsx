import { useGetTopProductsQuery } from "../../redux/api/productApiSlice";
import Message from "../../components/Message";
import Loader from "../../components/Loader";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/features/cart/cartSlice";
import { toast } from "react-toastify";

const ProductCarousel = () => {
  const { data: products, isLoading, error } = useGetTopProductsQuery();
  const dispatch = useDispatch();

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,        // arrows cause layout issues on mobile; dots are enough
    autoplay: true,
    autoplaySpeed: 4000,
    adaptiveHeight: false,
  };

  if (isLoading) return <div className="flex justify-center py-10"><Loader /></div>;
  if (error) return <Message variant="danger">{error?.data?.message || error.error}</Message>;

  return (
    <div className="w-full">
      <Slider {...settings}>
        {products.map((product) => (
          <div key={product._id} className="outline-none px-0.5">
            <div className="relative rounded-2xl overflow-hidden w-full" style={{ height: "clamp(220px, 40vw, 380px)" }}>
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {/* gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <div className="flex items-center gap-1 mb-1">
                  <FaStar className="text-yellow-400" size={11} />
                  <span className="text-xs text-yellow-400 font-medium">{product.rating?.toFixed(1)}</span>
                  <span className="text-xs text-gray-400 ml-1 hidden sm:inline">({product.numReviews} reviews)</span>
                </div>
                <h2 className="text-base sm:text-xl font-bold text-white mb-1 line-clamp-1">{product.name}</h2>
                <p className="text-xs sm:text-sm text-gray-300 mb-3 line-clamp-2 hidden sm:block">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl sm:text-2xl font-black text-pink-400">${product.price}</span>
                  <div className="flex gap-2">
                    <Link
                      to={`/product/${product._id}`}
                      className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 backdrop-blur-sm text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-white/20 transition-colors"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => {
                        dispatch(addToCart({ ...product, qty: 1 }));
                        toast.success("Added to cart!", { autoClose: 1500 });
                      }}
                      className="px-3 py-1.5 sm:px-4 sm:py-2 bg-pink-500 text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-pink-600 transition-colors flex items-center gap-1"
                    >
                      <AiOutlineShoppingCart size={14} />
                      <span className="hidden xs:inline">Add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ProductCarousel;
