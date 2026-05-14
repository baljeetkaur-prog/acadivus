"use client";

import "./TopHighlights.css";
import { FaUniversity, FaGlobe, FaUserGraduate } from "react-icons/fa";

export default function TopHighlights() {
  return (
    <section className="highlights">
      <div className="highlights-inner">

        {/* HEADER */}
        <div className="highlights-header">
       <div className="badge">Why Students Choose Acadivus Group</div>

<h2>
  Turning Ambitions into <span>Global Success</span>
</h2>

<p>
  Acadivus Group goes beyond admissions. With strong university partnerships,
  expert mentorship, and end-to-end guidance, we simplify your journey
  from choosing the right course to settling abroad with confidence.
</p>
        </div>

        {/* CARDS */}
        <div className="highlights-cards">

          {/* CARD 1 */}
          <div className="highlight-card pink">
            <div className="card-top">
              <div className="icon-box pink-icon">
                <FaUniversity />
              </div>
             <h3>Exclusive University Network</h3>
            </div>
<p>
  Gain access to top-ranked international universities through our
  trusted partnerships, ensuring genuine admissions and better opportunities.
</p>
          </div>

          {/* CARD 2 */}
          <div className="highlight-card yellow">
            <div className="card-top">
              <div className="icon-box yellow-icon">
                <FaGlobe />
              </div>
             <h3>Global Study Destinations</h3>
            </div>

<p>
  Unlock opportunities across the UK, USA, Canada, and Europe with
  tailored guidance designed around your goals and career aspirations.
</p>
          </div>

          {/* CARD 3 */}
          <div className="highlight-card blue">
            <div className="card-top">
              <div className="icon-box blue-icon">
                <FaUserGraduate />
              </div>
            <h3>End-to-End Student Support</h3>
            </div>

       <p>
  From shortlisting universities to visa approvals and beyond, we provide
  personalized support at every step to ensure a smooth and successful journey.
</p>
          </div>

        </div>
      </div>
    </section>
  );
}