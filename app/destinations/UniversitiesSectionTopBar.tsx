"use client";

import Image from "next/image";
import "./UniversitiesSectionTopBar.css";

const countries = [
  { name: "UK", flag: "/images/flag1.png" },
  { name: "USA", flag: "/images/flag2.png" },
  { name: "Canada", flag: "/images/flag5.png" },
  { name: "Ireland", flag: "/images/flag4.png" },
  { name: "France", flag: "/images/flag3.png" },
  { name: "Poland", flag: "/images/flag7.png" },
  { name: "Netherlands", flag: "/images/flag6.png" },
];

export default function UniversitiesSectionTopBar({
  selectedCountry,
  setSelectedCountry,
}: {
  selectedCountry: string;
  setSelectedCountry: (c: string) => void;
}) {
  return (
    <div className="destTop-countries">
      {countries.map((c) => (
        <button
          key={c.name}
        className={`destTop-countryBtn ${
  selectedCountry.toLowerCase() === c.name.toLowerCase()
    ? "active"
    : ""
}`}
          onClick={() => setSelectedCountry(c.name)}
        >
          <Image
            src={c.flag}
            alt={c.name}
            width={22}
            height={16}
            className="destTop-flag"
          />
          <span>{c.name}</span>
        </button>
      ))}
    </div>
  );
}