import { useSelector } from "react-redux";

const FavoritesCount = () => {
  const favorites = useSelector((state) => state.favorites);
  const favoriteCount = favorites.length;

  if (favoriteCount === 0) return null;

  return (
    <span className="absolute -top-2 -right-2 w-4 h-4 flex items-center justify-center text-[10px] font-bold bg-pink-500 text-white rounded-full">
      {favoriteCount}
    </span>
  );
};

export default FavoritesCount;
