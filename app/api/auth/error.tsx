'use client'

import { useRouter } from "next/router";
import { useEffect } from "react";

const ErrorPage = () => {
  const router = useRouter();
  const { error } = router.query; // Get the error from the URL query

  useEffect(() => {
    if (error) {
      // You can log the error or display it on the page
      console.error("Authentication error:", error);
    }
  }, [error]);

  return (
    <div>
      <h1>Authentication Error</h1>
      <p>{error ? `Error: ${error}` : "An unknown error occurred during authentication."}</p>
    </div>
  );
};

export default ErrorPage;
