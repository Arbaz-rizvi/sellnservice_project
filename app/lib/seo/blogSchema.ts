import { BlogDetails } from "@/app/states/blogState";


// const stripHtml = (html?: string) => {
//   if (!html) return "";
//   return html.replace(/<[^>]*>/g, "");
// };

export const generateBlogSchema = (blog: BlogDetails) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const schema: Record<string, any> = {
    "@context": "https://schema.org",

    "@type": "BlogPosting",

    mainEntityOfPage: {
      "@type": "WebPage",

      "@id": `https://www.sellnservice.com/blogs/${blog.slug}`,
    },

    headline: blog.title,

    image: [
      `https://www.sellnservice.com${blog.image}`,
    ],

    author: {
      "@type": "Person",

      name: blog.author,

      image: blog.authour_image
        ? `https://www.sellnservice.com${blog.authour_image}`
        : undefined,

      jobTitle: blog.author_designation || undefined,

      url: blog.author_profile_url || undefined,
    },

    publisher: {
      "@type": "Organization",

      name: "SellNService",

      logo: {
        "@type": "ImageObject",

        url: "https://www.sellnservice.com/logo.png",
      },
    },

    datePublished: blog.created,

    dateModified: blog.created,

    dateCreated: blog.updated || blog.created,

    inLanguage: "en-IN",

    isPartOf: {
      "@type": "Blog",

      name: "SellNService Blog",

      url: "https://www.sellnservice.com/blogs",
    },
  };

  // Optional Description
//   if (blog.description) {
//     schema.description = stripHtml(blog.description).slice(0, 160);
//   }

  // Optional Category
  if (blog.blog_category?.name) {
    schema.articleSection = blog.blog_category.name;
  }

  // Optional Tags
  if (blog.blog_tags?.length) {
    schema.keywords = blog.blog_tags.map((tag) => tag.name);
  }

  return schema;
};