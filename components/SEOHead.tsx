import React from 'react';
import { MetaSEO } from '../types';

const SEOHead: React.FC<MetaSEO> = ({ title, description, canonical, schema, noIndex = false }) => {
  const siteTitle = "Umsetzia | Websites & Prozessautomatisierung";
  const fullTitle = `${title} | ${siteTitle}`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="robots" content={noIndex ? "noindex,nofollow" : "index,follow"} />
      {canonical && <link rel="canonical" href={canonical} />}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </>
  );
};

export default SEOHead;