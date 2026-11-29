import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 ${className}`}>
      {children}
    </div>
  );
}
