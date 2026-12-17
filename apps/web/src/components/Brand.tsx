import { Link } from "react-router-dom";
import { Command } from "lucide-react";
export default function Brand() {
  return (
    <Link to="/" className="brand">
      <span className="brand-mark">
        <Command size={22} />
      </span>
      tinker<span className="brand-dot">.</span>
    </Link>
  );
}
