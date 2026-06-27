import { Link } from "react-router-dom";
import HeartIcon from "./HeartIcon";

const SmallProduct = ({ product }) => {
  return (
    <div className="w-full min-w-0">
      <div className="relative rounded-xl overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full object-cover rounded-xl"
          style={{ aspectRatio: "4/3", height: "auto" }}
        />
        <div className="absolute top-2 right-2">
          <HeartIcon product={product} />
        </div>
      </div>

      <div className="mt-2 px-1">
        <Link to={`/product/${product._id}`}>
          <h2 className="text-sm font-medium text-white truncate hover:text-pink-400 transition-colors">
            {product.name}
          </h2>
        </Link>
        <span className="text-xs font-semibold text-pink-400 mt-0.5 block">
          ${product.price}
        </span>
      </div>
    </div>
  );
};

export default SmallProduct;
