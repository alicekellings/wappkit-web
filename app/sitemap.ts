import { MetadataRoute } from "next";
import { allDocs, allPosts } from "contentlayer/generated";

import { BLOG_CATEGORIES } from "@/config/blog";
import { siteConfig } from "@/config/site";
import { CARNET_COPY } from "@/lib/carnet-copy";
import { IMAGE_SPECS } from "@/lib/image-specs";
import { PHOTO_SPECS } from "@/lib/photo-specs";
import { tools } from "@/lib/tools";

const baseUrl = siteConfig.url;

function toAbsoluteUrl(path: string) {
  return `${baseUrl}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: toAbsoluteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: toAbsoluteUrl("/tools"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: toAbsoluteUrl("/tools/reddit-shadowban-checker"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      // "subreddit viewer" 590/mo KD 15; "subreddit traffic tracker" 390/mo KD 15.
      // Both are tool pages, so they can rank where a blog post would not.
      url: toAbsoluteUrl("/tools/subreddit-viewer"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: toAbsoluteUrl("/tools/subreddit-traffic-tracker"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      // Android APK 下载页：移动端占 GSC 点击 62%，扩展装不了，给手机一个本地工具入口。
      url: toAbsoluteUrl("/tools/reddit-reader-android"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },    {
      url: toAbsoluteUrl("/blog"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: toAbsoluteUrl("/download"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      // 「reddit viewer」是 GSC 里展示量最大、排名最靠后的意图词（1752 展示 / 平均 24 位），
      // 单独给它一个落地页，priority 低于 /tools 但高于通用营销页。
      url: toAbsoluteUrl("/reddit-viewer"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      // 「reddit alerts / monitoring」405 展示 0 点击：有需求没有承接页，
      // 1.3.0 的告警功能上线后配这个页面。
      url: toAbsoluteUrl("/reddit-alerts"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      // 「redditsave alternative」意图簇：215 展示 0 点击。
      // 页面明确只做文字存档、不做媒体下载，避免引来错误期待。
      url: toAbsoluteUrl("/reddit-save"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: toAbsoluteUrl("/toolkit"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: toAbsoluteUrl("/privacy/reddit-reader"),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: toAbsoluteUrl("/pricing"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: toAbsoluteUrl("/license"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: toAbsoluteUrl("/license/retrieve"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: toAbsoluteUrl("/tools/wappkit-app-setup/support"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    // TabMem 的隐私页是独立静态路由，单独列出；产品页现在由工具注册表生成，
// 不要再手写一条，否则 sitemap 里会出现重复 URL。
    {
      url: toAbsoluteUrl("/privacy/tabmem"),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: toAbsoluteUrl("/contact"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: toAbsoluteUrl("/about"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: toAbsoluteUrl("/privacy"),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: toAbsoluteUrl("/terms"),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  const toolRoutes: MetadataRoute.Sitemap = tools.map((tool) => ({
    url: toAbsoluteUrl(`/tools/${tool.slug}`),
    lastModified: now,
    changeFrequency: tool.status === "live" ? "weekly" : "monthly",
    priority: tool.status === "live" ? 0.85 : 0.7,
  }));

  // 免费网页工具：8 个平台图片规格检测页。它们是桌面软件的引流入口，
  // 优先给 0.85，与在售产品页持平 —— 这些页承接的是 "amazon image size" 这类
  // 搜索量远高于品牌词的通用意图。
  const freeToolRoutes: MetadataRoute.Sitemap = IMAGE_SPECS.map((spec) => ({
    url: toAbsoluteUrl(`/tools/${spec.slug}`),
    lastModified: new Date(spec.lastVerified),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  // 西语线（/es/）：证件照工具与两篇配套说明。hreflang 由页面自身的 metadata 输出，
  // 这里只负责让这三个 URL 被发现；lastmod 用规格核对日，不是每次构建日。
  const esVerified = PHOTO_SPECS[0]?.source.consulted ?? "2026-11-27";
  const carnetRoutes: MetadataRoute.Sitemap = CARNET_COPY.map((page) => ({
    url: toAbsoluteUrl(`/es/${page.slug}`),
    lastModified: new Date(esVerified),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const blogCategoryRoutes: MetadataRoute.Sitemap = BLOG_CATEGORIES.map((category) => ({
    url: toAbsoluteUrl(`/blog/category/${category.slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  const blogPostRoutes: MetadataRoute.Sitemap = allPosts
    .filter((post) => post.published)
    .map((post) => ({
      url: toAbsoluteUrl(`/blog/${post.slugAsParams}`),
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

  const docRoutes: MetadataRoute.Sitemap = allDocs
    .filter((doc) => doc.published)
    .map((doc) => ({
      url: toAbsoluteUrl(doc.slug),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: doc.slugAsParams === "" ? 0.8 : 0.7,
    }));

  return [
    ...staticRoutes,
    ...freeToolRoutes,
    ...carnetRoutes,
    ...toolRoutes,
    ...blogCategoryRoutes,
    ...blogPostRoutes,
    ...docRoutes,
  ];
}
