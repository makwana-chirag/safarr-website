import React, { ReactNode } from "react";
import "./tooltip.scss";

interface TooltipProps {
  children: ReactNode;
  title: string;
  extraClass?: string;
}

const Tooltip: React.FC<TooltipProps> = ({
  children,
  title,
  extraClass = "",
}) => (
  <div className={`tooltip-container ${extraClass}`}>
    {children}
    <div className="tooltip-text">{title}</div>
  </div>
);

export default Tooltip;
