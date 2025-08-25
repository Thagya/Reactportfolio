import React from "react"
import clsx from "clsx"

export const Progress = ({ value, className }) => {
  return (
    <div className={clsx("w-full h-3 bg-gray-300 rounded-full overflow-hidden", className)}>
      <div
        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
        style={{ width: `${value}%` }}
      />
    </div>
  )
}
