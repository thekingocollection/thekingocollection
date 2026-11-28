import type { MetadataRoute } from 'next';
export default function sitemap():MetadataRoute.Sitemap{return [{url:'https://thekingocollection.vercel.app',lastModified:new Date(),changeFrequency:'weekly',priority:1},{url:'https://thekingocollection.vercel.app/track-order',lastModified:new Date(),changeFrequency:'monthly',priority:.4}];}
