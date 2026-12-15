import type { Metadata } from "next";
import { PageNotFound } from "./components/PageNotfound/PageNotFound";

export const metadata: Metadata = {
  title: "404 Page Not Found | SellnService",
  description: "The page you are looking for does not exist.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div>
      <PageNotFound/>
    </div>
  );
}