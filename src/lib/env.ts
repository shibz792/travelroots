import { siteConfig } from "@/data/site";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url;
