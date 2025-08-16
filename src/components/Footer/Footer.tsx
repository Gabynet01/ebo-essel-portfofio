import { MAX_WIDTH } from "@/constants/global";
import React from "react";

function Footer() {
  return (
    <div className="!mx-auto !px-8 !py-12" style={{ maxWidth: MAX_WIDTH }}>
      &copy; Ebo Essel. All rights reserved.
    </div>
  );
}

export default Footer;
