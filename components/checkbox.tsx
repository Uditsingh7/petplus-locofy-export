import type { NextPage } from "next";
import { type CSSProperties } from "react";

export type CheckboxType = {
  className?: string;

  /** Variant props */
  checked?: CSSProperties["checked"];
  indeterminate?: CSSProperties["indeterminate"];
  size?: CSSProperties["size"];
  state?: CSSProperties["state"];
  text?: CSSProperties["text"];
  type?: CSSProperties["type"];
};

const Checkbox: NextPage<CheckboxType> = ({
  className = "",
  checked = false,
  indeterminate = false,
  size = "sm",
  state = "Default",
  text = false,
  type = "Checkbox",
}) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="h-4 w-4 relative rounded-spacing-xs border-colors-border-border-primary border-solid border-[1px] box-border overflow-hidden shrink-0" />
    </div>
  );
};

export default Checkbox;
