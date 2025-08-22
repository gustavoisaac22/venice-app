import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Card: React.FC<CardProps> = ({ children, className = "", ...props }) => {
  return (
    <div
      className={`bg-slate-800/60 border border-slate-700 shadow-2xl rounded-2xl backdrop-blur-md ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};