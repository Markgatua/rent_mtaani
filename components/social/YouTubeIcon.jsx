'use client'

import YouTubeIcon from "@mui/icons-material/YouTube";

export default function YouTubeButton({ href = "#" }) {
  return (
    <a
      href={href}
      className="w-10 h-10 flex items-center justify-center rounded-full bg-[#FF0000] hover:bg-[#cc0000] transition shadow-lg"
      aria-label="YouTube"
    >
      <YouTubeIcon sx={{ fontSize: 18, color: "white" }} />
    </a>
  );
}


