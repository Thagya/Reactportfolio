import React from "react"
import clsx from "clsx"

export const Input = ({ className, ...props }) => {
  return (
    <input
      className={clsx(
        "w-full px-4 py-2 rounded-lg bg-input text-foreground border border-border",
        "focus:outline-none focus:ring-2 focus:ring-primary transition-shadow",
        "shadow-inner hover:shadow-[0_0_10px_rgba(139,92,246,0.3)]",
        className
      )}
      {...props}
    />
  )
}
