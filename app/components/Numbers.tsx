"use client";

import Image from "next/image";
import "./Numbers.css";

export default function Numbers() {
  return (
    <section className="num-wrapper">
      <div className="num-container">

        {/* LEFT CONTENT */}
        <div className="num-left">
<h2>
  Shaping Futures Through <span>Global Education Success</span>
</h2>
<p>
  Acadivus Group has guided thousands of students toward top international universities,
  delivering proven results through expert counselling, seamless applications,
  and high visa success rates.
</p>
        </div>

        {/* OVERFLOW IMAGE */}
        <div className="num-image">
          <Image
            src="/images/number.png"
            alt="student"
            fill
          />
        </div>

      </div>
    </section>
  );
}