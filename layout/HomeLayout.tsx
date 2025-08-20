import { ReactNode } from "react";
import "./homeLayout.scss";

export const HomeLayout = ({ children }: { children: ReactNode }) => (
  <div className="background-pattern">{children}</div>
);
