import type { MetadataRoute } from 'next';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:'/',disallow:['/studio/','/api/','/checkout/','/cart/']},sitemap:'https://thekingocollection.vercel.app/sitemap.xml'};}
