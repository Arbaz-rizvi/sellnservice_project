'use client';

import React from "react";
import { useSubscription } from "@/app/hooks/useSubscription";

export const NewsletterSubscription = () => {
  const { email, setEmail, message, loading, handleSubscribe } = useSubscription();

  return (
    <div className="news-letter-container">
      <input
        type="email"
        placeholder="Enter your email id"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button
        className="subscribe-container"
        onClick={handleSubscribe}
        disabled={loading}
      >
        <span>{loading ? "Subscribing..." : "Subscribe"}</span>
      </button>

      {message && (
        <p
          style={{
            color:
              message.includes("already") || message.includes("required")
                ? "red"
                : "green",
            marginTop: "8px",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
};
