'use client'

import TwitterIcon from "@mui/icons-material/Twitter";

export default function TwitterButton({ href = "#" }) {
  return (
    <a
      href={href}
      className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1DA1F2] hover:bg-[#1991da] transition shadow-lg"
      aria-label="Twitter"
    >
      <TwitterIcon sx={{ fontSize: 18, color: "white" }} />
    </a>
  );
}


