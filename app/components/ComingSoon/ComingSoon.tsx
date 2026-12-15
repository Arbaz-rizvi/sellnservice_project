"use client"

import { useRouter } from "next/navigation";
import "./ComingSoon.scss";
import { ArrowLeft, Rocket } from "lucide-react";
const ComingSoon = () => {
  const router = useRouter()

  return (
    <section className="comingSoon">
      <div className="floating floating-1"></div>
      <div className="floating floating-2"></div>

      <div className="comingSoon__card">
        <div className="comingSoon__animation">
          <div className="orbit orbit-1"></div>
          <div className="orbit orbit-2"></div>

          <div className="rocketBox">
            <Rocket size={38} />
          </div>
        </div>

        <span className="comingSoon__tag">
          New Experience On The Way
        </span>

        <h1>
          This Page Is <span>Under Construction</span>
        </h1>

        <p>
          We’re carefully working on this feature for you.
          The experience will be available very soon.
        </p>

        <button onClick={() => router.push("/")}>
          <ArrowLeft size={18} />
          Reach Home
        </button>
      </div>
    </section>
  );
};

export default ComingSoon;