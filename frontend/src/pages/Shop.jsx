import { useEffect, useState, useCallback } from "react";
import { useFetchCategoriesQuery } from "../redux/api/categoryApiSlice";
import Loader from "../components/Loader";
import ProductCard from "./Products/ProductCard";
import { FiFilter, FiX, FiRefreshCw } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import SEO from "../components/SEO";
import { getItemListSchema, getBreadcrumbSchema } from "../utils/structuredData";

const Shop = () => {
  const { data: categories, isLoading: catsLoading } = useFetchCategoriesQuery();

  const [allProducts, setAllProducts]       = useState([]);
  const [products, setProducts]             = useState([]);
  const [loading, setLoading]               = useState(true);

  // Filters
  const [checkedCats, setCheckedCats]       = useState([]);
  const [selectedBrand, setSelectedBrand]   = useState("");
  const [minPrice, setMinPrice]             = useState("");
  const [maxPrice, setMaxPrice]             = useState("");
  const [minRating, setMinRating]           = useState(0);
  const [inStockOnly, setInStockOnly]       = useState(false);
  const [sortBy, setSortBy]                 = useState("default");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // ── Fetch from backend by category ──────────────────────────────
  const fetchProducts = useCallback(async (cats) => {
    setLoading(true);
    try {
      const res = await fetch("/api/products/filtered-products", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ checked: cats, radio: [] }),
      });
      const data = await res.json();
      setAllProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Filter fetch error:", err);
      setAllProducts([]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchProducts(checkedCats);
    setSelectedBrand("");
  }, [checkedCats, fetchProducts]);

  // ── Client-side filters ──────────────────────────────────────────
  useEffect(() => {
    let result = [...allProducts];

    if (selectedBrand)    result = result.filter((p) => p.brand === selectedBrand);
    if (minPrice !== "")  result = result.filter((p) => p.price >= parseFloat(minPrice));
    if (maxPrice !== "")  result = result.filter((p) => p.price <= parseFloat(maxPrice));
    if (minRating > 0)    result = result.filter((p) => p.rating >= minRating);
    if (inStockOnly)      result = result.filter((p) => p.countInStock > 0);

    // Sort
    if (sortBy === "price-asc")   result.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc")  result.sort((a, b) => b.price - a.price);
    if (sortBy === "rating")      result.sort((a, b) => b.rating - a.rating);
    if (sortBy === "newest")      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    setProducts(result);
  }, [allProducts, selectedBrand, minPrice, maxPrice, minRating, inStockOnly, sortBy]);

  const handleCategoryCheck = (checked, id) => {
    setCheckedCats((prev) =>
      checked ? [...prev, id] : prev.filter((c) => c !== id)
    );
  };

  const reset = () => {
    setCheckedCats([]);
    setSelectedBrand("");
    setMinPrice("");
    setMaxPrice("");
    setMinRating(0);
    setInStockOnly(false);
    setSortBy("default");
  };

  const uniqueBrands = [...new Set(allProducts.map((p) => p.brand).filter(Boolean))];
  const activeFilters =
    checkedCats.length +
    (selectedBrand ? 1 : 0) +
    (minPrice || maxPrice ? 1 : 0) +
    (minRating ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  // ── Filter panel ─────────────────────────────────────────────────
  const FilterPanel = () => (
    <div className="flex flex-col gap-5">

      {/* Sort */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Sort By
        </p>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full rounded-lg px-2 py-1.5 text-xs"
        >
          <option value="default">Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating">Top Rated</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      <div className="h-px bg-[#2a2a3a]" />

      {/* Categories */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Categories
        </p>
        <div className="flex flex-col gap-1.5">
          {catsLoading ? (
            <Loader size="sm" />
          ) : (
            categories?.map((c) => (
              <label key={c._id} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={checkedCats.includes(c._id)}
                  onChange={(e) => handleCategoryCheck(e.target.checked, c._id)}
                  className="accent-pink-500 w-3.5 h-3.5 flex-shrink-0"
                />
                <span className="text-gray-400 group-hover:text-white transition-colors truncate text-xs">
                  {c.name}
                </span>
              </label>
            ))
          )}
        </div>
      </div>

      <div className="h-px bg-[#2a2a3a]" />

      {/* Brands */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Brands
        </p>
        {uniqueBrands.length === 0 ? (
          <p className="text-xs text-gray-600">Select a category first</p>
        ) : (
          <div className="flex flex-col gap-1.5 max-h-36 overflow-y-auto no-scrollbar">
            {uniqueBrands.map((brand) => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  name="brand"
                  checked={selectedBrand === brand}
                  onChange={() =>
                    setSelectedBrand((prev) => (prev === brand ? "" : brand))
                  }
                  className="accent-pink-500 w-3.5 h-3.5 flex-shrink-0"
                />
                <span className="text-gray-400 group-hover:text-white transition-colors truncate text-xs">
                  {brand}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="h-px bg-[#2a2a3a]" />

      {/* Price Range */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Price Range ($)
        </p>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full rounded-lg px-2 py-1.5 text-xs"
          />
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full rounded-lg px-2 py-1.5 text-xs"
          />
        </div>
      </div>

      <div className="h-px bg-[#2a2a3a]" />

      {/* Min Rating */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Min Rating
        </p>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setMinRating((prev) => (prev === star ? 0 : star))}
              className="transition-transform hover:scale-110 active:scale-90"
            >
              <FaStar
                size={16}
                className={star <= minRating ? "text-yellow-400" : "text-gray-700"}
              />
            </button>
          ))}
        </div>
        {minRating > 0 && (
          <p className="text-xs text-gray-500 mt-1">{minRating}+ stars</p>
        )}
      </div>

      <div className="h-px bg-[#2a2a3a]" />

      {/* In Stock */}
      <label className="flex items-center justify-between cursor-pointer">
        <span className="text-xs font-semibold text-gray-400">In Stock Only</span>
        <div
          onClick={() => setInStockOnly((v) => !v)}
          className={`w-9 h-5 rounded-full relative transition-colors cursor-pointer ${
            inStockOnly ? "bg-pink-500" : "bg-[#2a2a3a]"
          }`}
        >
          <div
            className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
              inStockOnly ? "translate-x-4" : "translate-x-0.5"
            }`}
          />
        </div>
      </label>

      <button
        onClick={reset}
        className="flex items-center justify-center gap-1.5 py-2 text-gray-400 border border-[#2a2a3a] rounded-lg hover:border-pink-500/50 hover:text-pink-400 transition-all text-xs"
      >
        <FiRefreshCw size={11} /> Reset All
      </button>
    </div>
  );

  return (
    <div className="page-container fade-in">
      <SEO
        title="Shop — All Products"
        description="Browse all products at ShopX. Filter by category, brand, price and rating. Find the best deals on electronics, clothing, footwear and more."
        keywords="shop, all products, filter, categories, brands, deals, ShopX"
        url="https://shopx.com/shop"
        structuredData={
          products.length > 0
            ? [
                getItemListSchema(products),
                getBreadcrumbSchema([
                  { name: "Home", path: "/" },
                  { name: "Shop", path: "/shop" },
                ]),
              ]
            : null
        }
      />
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="font-bold text-white" style={{ fontSize: "var(--text-2xl)" }}>
            Shop
          </h1>
          <p className="text-gray-500 text-xs mt-0.5">
            {loading ? "Loading…" : `${products.length} products`}
          </p>
        </div>
        <button
          className="md:hidden flex items-center gap-1.5 px-3 py-1.5 bg-[#16161f] border border-[#2a2a3a] rounded-lg text-gray-400 text-xs"
          onClick={() => setMobileFilterOpen(true)}
        >
          <FiFilter size={12} /> Filters
          {activeFilters > 0 && (
            <span className="w-4 h-4 flex items-center justify-center text-[9px] bg-pink-500 text-white rounded-full">
              {activeFilters}
            </span>
          )}
        </button>
      </div>

      <div className="flex gap-3 items-start min-w-0 overflow-hidden w-full">

        {/* Desktop sidebar */}
        <aside
          className="hidden md:flex flex-col flex-shrink-0 overflow-hidden"
          style={{ width: "clamp(9rem,13vw,13rem)", maxWidth: "180px" }}
        >
          <div
            className="card overflow-y-auto overflow-x-hidden no-scrollbar"
            style={{ padding: "clamp(0.6rem,1.2vw,1rem)", maxHeight: "calc(100vh - 6rem)" }}
          >            <FilterPanel />
          </div>
        </aside>

        {/* Mobile drawer */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div className="absolute inset-0 bg-black/60" onClick={() => setMobileFilterOpen(false)} />
            <div
              className="absolute right-0 top-0 h-full bg-[#16161f] overflow-y-auto no-scrollbar fade-in"
              style={{ width: "min(280px,85vw)", padding: "1rem" }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold text-white text-sm">Filters</span>
                <button onClick={() => setMobileFilterOpen(false)} className="text-gray-400">
                  <FiX size={18} />
                </button>
              </div>
              <FilterPanel />
            </div>
          </div>
        )}

        {/* Products */}
        <div className="flex-1 min-w-0 overflow-hidden w-full">
          {loading ? (
            <div className="flex justify-center py-20"><Loader size="lg" /></div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-500">
              <p className="font-medium text-white text-sm">No products found</p>
              <p className="text-xs mt-1">Try adjusting your filters</p>
              <button onClick={reset} className="btn-primary mt-4 text-xs px-4 py-2">
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {products.map((p) => <ProductCard key={p._id} p={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
