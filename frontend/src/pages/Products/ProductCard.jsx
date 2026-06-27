import { Link } from "react-router-dom";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/features/cart/cartSlice";
import { toast } from "react-toastify";
import HeartIcon from "./HeartIcon";
import Ratings from "./Ratings";

const ProductCard = ({ p }) => {
  const dispatch = useDispatch();

  const addToCartHandler = () => {
    dispatch(addToCart({ ...p, qty: 1 }));
    toast.success("Added to cart!", { autoClose: 1500 });
  };

  return (
    <div className="card group fade-in flex flex-col overflow-hidden">
      {/* Image */}
      <section className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
        <Link to={`/product/${p._id}`}>
          <img
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            src={p.image}
            alt={p.name}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </Link>
        <div className="absolute top-2 right-2">
          <HeartIcon product={p} />
        </div>
        {p?.brand && (
          <span className="badge badge-pink absolute bottom-2 left-2 text-[10px]">
            {p.brand}
          </span>
        )}
      </section>

      {/* Content */}
      <div className="flex flex-col flex-1 p-2 min-w-0 overflow-hidden">
        {/* Product name — 14px mobile → 16px desktop */}
        <Link to={`/product/${p._id}`}>
          <h5 className="
            font-semibold text-white line-clamp-2 hover:text-pink-400
            transition-colors leading-snug mb-1
            text-[14px]
            md:text-[14.4px]
            lg:text-[15px]
            xl:text-[16px]
          ">
            {p?.name}
          </h5>
        </Link>

        {/* Rating + Price row */}
        <div className="flex items-center justify-between gap-1 mb-1 min-w-0">
          <div className="flex-shrink-0">
            <Ratings value={p?.rating || 0} />
          </div>
          <span className="
            font-bold text-pink-400 flex-shrink-0
            text-[13px]
            md:text-[14px]
            lg:text-[14px]
            xl:text-[15px]
          ">
            ${p?.price}
          </span>
        </div>

        {/* Description — hidden on mobile, shown on tablet+ */}
        <p className="
          text-gray-500 line-clamp-2 mt-1
          hidden
          md:block md:text-[12px]
          lg:text-[13px]
          xl:text-[13.6px]
        ">
          {p?.description?.substring(0, 80)}…
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-2">
          <Link
            to={`/product/${p._id}`}
            className="font-semibold text-pink-400 hover:text-pink-300 transition-colors text-[11px] md:text-[12px] flex items-center gap-1"
          >
            Details →
          </Link>
          <button
            onClick={addToCartHandler}
            title="Add to cart"
            className="flex items-center justify-center rounded-full bg-pink-500/10 hover:bg-pink-500 text-pink-400 hover:text-white transition-all duration-200 active:scale-90 w-8 h-8"
          >
            <AiOutlineShoppingCart size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
