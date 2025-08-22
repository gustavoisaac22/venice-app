import React from "react";

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CardContent: React.FC<CardContentProps> = ({ children, className = "", ...props }) => {
  return (
    <div className={`p-8 flex flex-col items-center space-y-6 ${className}`} {...props}>
      {children}
    </div>
  );
};