import { Helmet } from "react-helmet-async";
import {
  APP_DEFAULT_IMAGE,
  APP_DESCRIPTION,
  APP_NAME,
  APP_TWITTER_HANDLE,
  APP_URL,
} from "../../constants/app.constants";

interface MetaTagsProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  image?: string;
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * MetaTags component for SEO optimization
 * Includes Open Graph and Twitter card metadata
 */
export const MetaTags = ({
  title = APP_NAME,
  description = APP_DESCRIPTION,
  canonicalUrl = APP_URL,
  image = APP_DEFAULT_IMAGE,
  noIndex = false,
  type = "website",
  publishedTime,
  modifiedTime,
}: MetaTagsProps) => {
  const fullTitle = title === APP_NAME ? APP_NAME : `${title} | ${APP_NAME}`;
  const imageUrl = image.startsWith("http") ? image : `${APP_URL}${image}`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content={APP_NAME} />

      {/* Article specific tags */}
      {type === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === "article" && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:site" content={APP_TWITTER_HANDLE} />
      <meta name="twitter:creator" content={APP_TWITTER_HANDLE} />
    </Helmet>
  );
};
