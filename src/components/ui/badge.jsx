import React from "react"
import clsx from "clsx"

export const Badge = ({ children, variant = "primary", className }) => {
  const variants = {
    primary: "bg-gradient-to-r from-primary to-secondary text-white shadow-lg",
    secondary: "bg-gradient-to-r from-gray-600 to-gray-800 text-gray-100",
    success: "bg-gradient-to-r from-green-500 to-emerald-700 text-white",
    danger: "bg-gradient-to-r from-red-500 to-pink-600 text-white",
  }

  return (
    <span
      className={clsx(
        "px-3 py-1 rounded-full text-xs font-semibold transition-transform transform hover:scale-105",
        "shadow-[0_0_12px_rgba(0,0,0,0.4)]",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
