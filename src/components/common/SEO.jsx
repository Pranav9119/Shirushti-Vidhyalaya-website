import React from 'react';
import { Helmet } from 'react-helmet-async';
import websiteData from '../../data/websiteData.json';

export const SEO = ({ title, description, keywords, url = '' }) => {
  const schoolName = "SHIRUSHTI VIDHYALAYA";
  const fullTitle = title ? `${title} | ${schoolName}` : schoolName;
  const metaDescription = description || `Official website of ${schoolName}. Excellence in education and character development since ${websiteData.schoolInfo.foundedYear}.`;
  
  // Structured Data (JSON-LD)
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": schoolName,
    "url": window.location.origin,
    "logo": `${window.location.origin}/favicon.svg`,
    "description": metaDescription,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": websiteData.schoolInfo.address
    },
    "telephone": websiteData.schoolInfo.phone,
    "email": websiteData.schoolInfo.email
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      
      {/* Open Graph / social media */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`https://www.shirushtividhyalaya.com${url}`} />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      
      {/* Structured Data Script */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};
