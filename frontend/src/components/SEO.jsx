import { Helmet } from "react-helmet-async";

const SEO = ({
  title,
  description,
  keywords,
  image,
  url,
  type = "website",
  noindex = false,
  structuredData = null,
}) => {
  const siteName  = "ShopX";
  const baseUrl   = "https://shopx.com";
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} — Premium E-Commerce Store`;
  const desc      = description || "Shop the best products across electronics, clothing, footwear, accessories, home & living, sports, beauty and books.";
  const img       = image  || `${baseUrl}/og-image.jpg`;
  const canonical = url    || baseUrl;
  const robots    = noindex ? "noindex, nofollow" : "index, follow";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description"  content={desc} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical"     href={canonical} />
      <meta name="robots"       content={robots} />

      <meta property="og:type"         content={type} />
      <meta property="og:title"        content={fullTitle} />
      <meta property="og:description"  content={desc} />
      <meta property="og:image"        content={img} />
      <meta property="og:image:width"  content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:url"          content={canonical} />
      <meta property="og:site_name"    content={siteName} />
      <meta property="og:locale"       content="en_US" />

      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:title"       content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image"       content={img} />
      <meta name="twitter:image:alt"   content={fullTitle} />

      <meta name="theme-color" content="#e91e8c" />

      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
