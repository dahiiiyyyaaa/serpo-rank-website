import { business, siteOrigin } from './business';
import { homePath } from './site-paths';
import { buildStructuredData, canonicalUrl, serializeJsonLd } from './structured-data';

export { siteOrigin } from './business';

export const seoPages = {
  home: {
    path: homePath,
    title: 'SEO for Home Cleaning Businesses | Serpo Rank',
    description: 'Serpo Rank helps home cleaning businesses improve Google rankings, attract more local customers, and generate qualified enquiries through strategic Local, Technical, and On-Page SEO.',
  },
  services: {
    path: '/services',
    canonicalPath: homePath,
    title: 'SEO Services for Home Cleaning Businesses',
    description: 'Explore SEO services from Serpo Rank, including Local SEO, Technical SEO, On-Page SEO, Off-Page SEO, and website optimization for home cleaning businesses.',
  },
  pricing: {
    path: '/packages',
    title: 'SEO Service Pricing | Serpo Rank',
    description: 'Review Serpo Rank’s SEO pricing and find a service plan suited to your website, goals, and growth stage.',
  },
  blog: {
    path: '/blog',
    title: 'SEO Insights and Resources for House Cleaning Businesses | Serpo Rank',
    description: 'Explore practical SEO strategies, expert guides, and actionable insights to help your cleaning business rank higher on Google.',
  },
  about: {
    path: '/about',
    title: 'About Us | SEO Specialists for Cleaning Businesses',
    description: 'Meet the team behind Serpo Rank. Learn about our approach to SEO, our expertise, and how we help home cleaning businesses improve their online visibility.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Serpo Rank | Discuss Your SEO Goals',
    description: 'Contact Serpo Rank to discuss your SEO, web development, or optimisation needs and the next steps for your project.',
  },
  technicalSeo: {
    path: '/services/technical-seo',
    title: 'Technical SEO Services | Serpo Rank',
    description: 'Improve crawlability, indexing, site structure, and technical performance with technical SEO services from Serpo Rank.',
  },
  localSeo: {
    path: '/services/local-seo',
    title: 'Local SEO Services For Home Cleaning Businesses | Serpo Rank',
    description: 'Reach more nearby customers with local SEO focused on local search visibility, business listings, and location relevance.',
  },
  onPageSeo: {
    path: '/services/on-page-seo',
    title: 'On-Page SEO Services For Home Cleaning Businesses | Serpo Rank',
    description: 'Strengthen your pages with on-page SEO that improves content relevance, page structure, and search visibility.',
  },
  websiteDevelopment: {
    path: '/services/website-development',
    title: 'Website Development & Optimization For Home Cleaning Businesses | Serpo Rank',
    description: 'Build and improve a fast, search-friendly website with web development and optimisation services from Serpo Rank.',
  },
  offPageSeo: {
    path: '/services/off-page-seo',
    title: 'Off-Page SEO Services For Home Cleaning Businesses | Serpo Rank',
    description: 'Build your website’s authority and reputation with off-page SEO focused on quality backlinks and broader search presence.',
  },
} as const;

export function seoHead(page: (typeof seoPages)[keyof typeof seoPages]) {
  const canonical = canonicalUrl(page);
  return {
    meta: [
      { title: page.title },
      { name: 'description', content: page.description },
      { property: 'og:title', content: page.title },
      { property: 'og:description', content: page.description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: business.name },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: `${siteOrigin}${business.logo.path}` },
      { property: 'og:image:alt', content: `${business.name} logo` },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: page.title },
      { name: 'twitter:description', content: page.description },
      { name: 'twitter:image', content: `${siteOrigin}${business.logo.path}` },
    ],
    links: [{ rel: 'canonical', href: canonical }],
    // Route-managed head scripts render during SSR/prerendering and are replaced
    // on navigation. Do not also inject this graph in a component or root route.
    scripts: [{
      id: 'serpo-rank-structured-data',
      type: 'application/ld+json',
      children: serializeJsonLd(buildStructuredData(page)),
    }],
  };
}

