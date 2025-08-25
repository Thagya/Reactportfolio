import * as React from "react"
import clsx from "clsx"

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}) {
  const baseStyles =
    "rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 focus:ring-2 focus:ring-offset-2"

  const variants = {
    primary: "bg-primary text-white shadow-lg hover:shadow-xl focus:ring-primary",
    secondary: "bg-secondary text-white shadow-lg hover:shadow-xl focus:ring-secondary",
    outline:
      "border border-border bg-transparent text-foreground hover:bg-card hover:text-primary focus:ring-primary",
  }

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-5 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  }

  return (
    <button
      className={clsx(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}
