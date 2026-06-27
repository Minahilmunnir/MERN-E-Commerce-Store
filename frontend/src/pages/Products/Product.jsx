import { Link } from "react-router-dom";
import HeartIcon from "./HeartIcon";
import Ratings from "./Ratings";

const Product = ({ product }) => (
  <div className="card group fade-in flex flex-col overflow-hidden">
    {/* Image */}
    <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute top-2 right-2">
        <HeartIcon product={product} />
      </div>
    </div>

    {/* Content */}
    <div className="p-3 flex flex-col flex-1">
      <Link to={`/product/${product._id}`}>
        <h2 className="
          font-semibold text-white line-clamp-2 hover:text-pink-400
          transition-colors leading-snug mb-1
          text-[14px]
          md:text-[14.4px]
          lg:text-[15px]
          xl:text-[16px]
        ">
          {product.name}
        </h2>
      </Link>

      <div className="flex items-center justify-between mt-auto pt-1">
        <Ratings value={product.rating || 0} />
        <span className="
          font-bold text-pink-400
          text-[14px]
          md:text-[14.4px]
          lg:text-[15px]
          xl:text-[16px]
        ">
          ${product.price}
        </span>
      </div>
    </div>
  </div>
);

export default Product;
