import { BlogDetails } from '@/app/components/BlogDetails/BlogDetails';
// import { PageProps } from '@/.next/types/app/page';
import React from 'react'
import { getBlogDetailsAction, getBlogListAction } from '@/app/api/blogs/blogs';
// import { BlogDetailState, BlogsState } from '@/app/states/blogState';
import { seoBlogMetaAction } from '@/app/api/seo/seo';
import { generateBlogSchema } from '@/app/lib/seo/blogSchema';
import { notFound } from 'next/navigation';
import { generateBlogBreadcrumbSchema } from '@/app/lib/seo/blogBreadcrumbSchema';

type PageProps = {
  params: Promise<{
    blogSlug: string;
  }>;
};

// ✅ Canonical for each blog detail page
export async function generateMetadata({ params }: PageProps) {
  const { blogSlug } = await params;

  const metaData = await seoBlogMetaAction(blogSlug);
  if (!metaData?.result) {
    notFound();
  }

  return {
    title: metaData.result.title,
    description: metaData.result.description,
    alternates: {
      canonical: `https://www.sellnservice.com/blog-details/${blogSlug}`,
    },
    // If you want keywords too (optional)
    // keywords: metaData.result.keyword,
  };
}

const BlogDetailPage = async ({ params }: PageProps) => {
  const { blogSlug } = await params;
  const [blogList, blog] = await Promise.all([
    getBlogListAction(),
    getBlogDetailsAction(blogSlug),
  ]);

  if (!blog || "error" in blog) {
    notFound();
  }
  const schema = generateBlogSchema(blog && blog.blog);

  const breadcrumbItems = [
    {
      name: "Home",
      url: "https://www.sellnservice.com",
    },
    {
      name: "Blogs",
      url: "https://www.sellnservice.com/blogs",
    },
    {
      name: blog?.blog?.title || "Blog Details",
      url: `https://www.sellnservice.com/blog-details/${blogSlug}`,
    }
  ];

  const blogDetailSchema = generateBlogBreadcrumbSchema(breadcrumbItems);



  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogDetailSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />
      <BlogDetails blog={blog} blogList={blogList} />
    </>
  )
}

export default BlogDetailPage;