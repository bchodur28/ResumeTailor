import React from "react";

const ResumeGrid = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`
        grid w-full grid-cols-1 gap-4
        min-[1200px]:grid-cols-2
        min-[1600px]:grid-cols-3
        min-[2200px]:grid-cols-4
        [&>.resume-card]:max-[1199px]:max-w-md
        ${className ?? ""}
      `}
    >
      {children}
    </div>
  );
};

export default ResumeGrid;
