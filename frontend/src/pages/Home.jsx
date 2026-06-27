import { Link, useParams } from "react-router-dom";
import { useGetProductsQuery } from "../redux/api/productApiSlice";
import Loader from "../components/Loader";
import Message from "../components/Message";
import Header from "../components/Header";
import Product from "./Products/Product";
import SEO from "../components/SEO";
import { getOrganizationSchema, getWebsiteSchema, getItemListSchema } from "../utils/structuredData";

const Home = () => {
  const { keyword } = useParams();
  const { data, isLoading, isError, error } = useGetProductsQuery({ keyword });

  // Build structured data — only when data is loaded
  const structuredData = !keyword && data?.products
    ? [getOrganizationSchema(), getWebsiteSchema(), getItemListSchema(data.products)]
    : keyword && data?.products
    ? getItemListSchema(data.products)
    : null;

  return (
    <div className="page-container fade-in">
      <SEO
        title={keyword ? `Search: ${keyword}` : "Home — Featured Products"}
        description="Discover top-rated electronics, clothing, footwear, accessories and more at ShopX."
        keywords="online shop, electronics, clothing, footwear, accessories, deals"
        url={keyword ? `https://shopx.com/search/${keyword}` : "https://shopx.com"}
        structuredData={structuredData}
      />
      {!keyword && <Header />}

      {isLoading ? (
        <div className="flex justify-center py-20"><Loader size="lg" /></div>
      ) : isError ? (
        <Message variant="danger">
          {error?.data?.message || error?.error || "An error occurred"}
        </Message>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <h1 className="font-bold text-white" style={{ fontSize: "var(--text-3xl)" }}>
                {keyword ? `Results for "${keyword}"` : "Featured Products"}
              </h1>
              <p className="text-gray-500 mt-1" style={{ fontSize: "var(--text-sm)" }}>
                {data?.products?.length} products available
              </p>
            </div>
            <Link to="/shop" className="btn-primary self-start sm:self-auto">
              Browse All →
            </Link>
          </div>

          <div className="product-grid">
            {data?.products?.map((product) => (
              <Product key={product._id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Home;
