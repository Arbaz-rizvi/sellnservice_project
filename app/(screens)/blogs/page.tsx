import { getBlogAction } from '@/app/api/blogs/blogs';
import { BlogList } from '@/app/components/BlogList/BlogList';
import { generateBlogBreadcrumbSchema } from '@/app/lib/seo/blogBreadcrumbSchema';
import { BlogListState } from '@/app/states/blogState';
import React from 'react'

export async function generateMetadata() {
  return {
    title: 'SellNService Blog – Device Selling, Repair & Tech Tips',
    description: 'Tips and guides on selling and repairing phones, laptops, tablets & watches. Expert reviews, buying advice and tech news from the SellNService blog.',
    alternates: {
      canonical: "https://www.sellnservice.com/blogs",
    },
  };
}

const BlogPage = async () => {
  const blogs: BlogListState = await getBlogAction();

  const breadcrumbItems = [
    {
      name: "Home",
      url: "https://www.sellnservice.com",
    },
    {
      name: "Blogs",
      url: "https://www.sellnservice.com/blogs",
    },
  ];

  const blogSchema = generateBlogBreadcrumbSchema(breadcrumbItems);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogSchema),
        }}
      />
      <BlogList blogs={blogs && blogs.blogs || []} />
    </>
  )
}

export default BlogPage;
