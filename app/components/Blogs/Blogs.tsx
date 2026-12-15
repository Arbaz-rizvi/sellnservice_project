import React from "react";
import "./blogs.scss";
import { BlogSlider } from "../BlogSlider/BlogSlider";
import { BlogListState } from "@/app/states/blogState";

interface BlogsProps {
  blogs: BlogListState;
}

export const Blogs = ({blogs}: BlogsProps) => {
  return (
    <div className="blog-slider-container">
      <BlogSlider blogs={blogs} />
    </div>
  );
};
