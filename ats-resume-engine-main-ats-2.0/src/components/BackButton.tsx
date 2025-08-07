import React from "react";
import { ArrowLeft } from "lucide-react";

const BackButton: React.FC<{ onClick?: () => void; className?: string }> = ({ onClick, className }) => (
  <button
    onClick={onClick}
    className={`flex items-center justify-center rounded-full bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 shadow-lg hover:scale-105 transition-transform duration-300 p-2 ${className}`}
    aria-label="Back"
    style={{ width: 40, height: 40 }}
  >
    <ArrowLeft className="w-6 h-6 text-white drop-shadow-lg" />
  </button>
);

export default BackButton;
