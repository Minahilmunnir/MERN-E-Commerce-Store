import { useGetTopProductsQuery } from "../redux/api/productApiSlice";
import Loader from "./Loader";
import SmallProduct from "../pages/Products/SmallProduct";
import ProductCarousel from "../pages/Products/ProductCarousel";

const Header = () => {
  const { data, isLoading, error } = useGetTopProductsQuery();

  if (isLoading) return <div className="flex justify-center py-10"><Loader /></div>;
  if (error) return null;

  return (
    <div className="flex flex-col lg:flex-row gap-6 mb-8 sm:mb-10">
      {/* Carousel */}
      <div className="flex-1 min-w-0">
        <ProductCarousel />
      </div>

      {/* Top rated — hidden on small, shown from lg */}
      <div className="hidden lg:block lg:w-60 xl:w-72 flex-shrink-0">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Top Rated</h3>
        <div className="grid grid-cols-2 gap-3">
          {data?.slice(0, 4).map((product) => (
            <SmallProduct key={product._id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Header;
