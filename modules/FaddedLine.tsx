import classNames from "classnames";
import "./style/faddedLine.scss";
export const FaddedLine = ({ className }: { className?: string }) => (
  <div className={classNames("line-container-header", className)}>
    <div className="line-header" />
  </div>
);
