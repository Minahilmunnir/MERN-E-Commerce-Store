import { useSelector } from "react-redux";
import { selectFavoriteProduct } from "../../redux/features/favorites/favoriteSlice";
import ProductCard from "./ProductCard";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import SEO from "../../components/SEO";

const Favorites = () => {
  const favorites = useSelector(selectFavoriteProduct);

  return (
    <div className="page-container fade-in">
      <SEO
        title="My Favorites"
        description="View and manage your saved favorite products on ShopX. Quick access to items you love."
        keywords="favorites, wishlist, saved products, ShopX"
        url="https://shopx.com/favorite"
      />
      <div className="flex items-center gap-3 mb-6 sm:mb-8">
        <FaHeart className="text-pink-500 flex-shrink-0" size={20} />
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white">Favorites</h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-0.5">{favorites.length} saved items</p>
        </div>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <FaHeart size={52} className="text-gray-800 mb-5" />
          <h2 className="text-lg sm:text-xl font-bold text-white mb-2">No favorites yet</h2>
          <p className="text-gray-500 mb-6 text-sm text-center">Save items you love by clicking the heart icon.</p>
          <Link to="/shop" className="btn-primary px-8 py-3 text-sm">Explore Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {favorites.map((product) => (
            <ProductCard key={product._id} p={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
