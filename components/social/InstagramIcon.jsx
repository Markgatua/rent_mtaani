'use client'

import InstagramIcon from "@mui/icons-material/Instagram";

export default function InstagramButton({ href = "#" }) {
  return (
    <a
      href={href}
      className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#515BD4] hover:brightness-110 transition shadow-lg"
      aria-label="Instagram"
    >
      <InstagramIcon sx={{ fontSize: 18, color: "white" }} />
    </a>
  );
}


