"use client";

import { Link, useLocation } from "@remix-run/react";
import { ReactNode } from "react";

export interface ClientLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export const ClientLink = ({
  children,
  href,
  className = "",
  onClick,
}: ClientLinkProps) => {
  const location = useLocation();
  return (
    <Link
      className={`${
        location.pathname === href ? "text-primary" : ""
      } ${className}`}
      to={href}
      onClick={onClick}
    >
      {children}
    </Link>
  );
};
