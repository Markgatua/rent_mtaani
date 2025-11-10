'use client'

import FacebookIcon from "@mui/icons-material/Facebook";

export default function FacebookButton({ href = "#" }) {
  return (
    <a
      href={href}
      className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1877F2] hover:bg-[#145dbf] transition shadow-lg"
      aria-label="Facebook"
    >
      <FacebookIcon sx={{ fontSize: 18, color: "white" }} />
    </a>
  );
}


