import React, { ReactNode } from "react";
import { cn } from "utils/twMerge";

interface Props {
  tag?: keyof typeof typographyClasses;
  className?: string;
  children?: ReactNode;
  id?: string;
}

const typographyClasses = {
  h1: "text-[2em] font-bold my-[0.67em] leading-[1.2em]",
  h2: "text-[1.5em] font-bold my-[0.67em] leading-[1.2em]",
  h3: "text-[1.17em] font-bold my-[0.67em] leading-[1.2em]",
  h4: "text-[1em] font-bold my-[0.67em] leading-[1.2em]",
  h5: "text-[0.83em] font-bold my-[0.67em] leading-[1.2em]",
  h6: "text-[0.67em] font-bold my-[0.67em] leading-[1.2em]",
  p: "block my-[1em]",
  span: "text-inherit",
  strong: "font-bold",
  small: "text-xs",
};

export const Typography: React.FC<Props> = ({
  tag = "p", // Default tag
  id,
  className = "",
  children,
}) => {
  const Tag = tag;

  return (
    <Tag id={id} className={cn(typographyClasses[tag], className)}>
      {children}
    </Tag>
  );
};
