import * as React from "react"
import clsx from "clsx"

export function Card({ className, ...props }) {
  return (
    <div
      className={clsx("card-3d animate-glow", className)}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }) {
  return (
    <div
      className={clsx("mb-4 border-b border-border pb-3", className)}
      {...props}
    />
  )
}

export function CardTitle({ className, ...props }) {
  return (
    <h3
      className={clsx("text-xl font-bold gradient-text", className)}
      {...props}
    />
  )
}

export function CardContent({ className, ...props }) {
  return (
    <div
      className={clsx("text-foreground text-sm space-y-2", className)}
      {...props}
    />
  )
}
