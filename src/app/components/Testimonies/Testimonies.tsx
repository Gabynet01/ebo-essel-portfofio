"use client";
import React from "react";
import { testimonies } from "@/constants/testimonies";

function Testimonies() {
  return (
    <div className="flex gap-4 items-center flex-nowrap overflow-x-scroll">
      {testimonies.map((testimony) => (
        <div key={testimony.name}>
          <p>{testimony.quote}</p>
          <p>{testimony.name}</p>
          <p>{testimony.position}</p>
          <p>{testimony.company}</p>
        </div>
      ))}
    </div>
  );
}

export default Testimonies;
