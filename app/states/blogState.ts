export type BLog = {
  id: number;
  title: string;
  image: string;
  slug: string;
  created: string;
};

export type BlogList = {
  id: number;
  title: string;
};

export type BlogCategory = {
  id: number;
  name: string;
  slug: string;
};

export type BlogTag = {
  id: number;
  name: string;
  slug: string;
};

export type BlogDetails = {
  id: number;
  title: string;
  image: string;
  slug: string;
  description: string;
  author: string;
  blog_category?: BlogCategory | null;

  blog_tags?: BlogTag[];
  author_feedback: string;
  author_designation: string;
  authour_image: string;
  author_profile_url: string;
  created: string;
  updated?: string;
  audio?: string;
};

export type BlogListState = {
  blogs: BLog[] | [];
  success?: boolean;
  error: string | null;
  loading: boolean;
};

export type BlogsState = {
  blogs: BlogList[] | [];
  success?: boolean;
  error: string | null;
  loading: boolean;
};

export type BlogDetailState = {
  blog: BlogDetails | undefined;
  success?: boolean;
  error: string | null;
  loading: boolean;
};

