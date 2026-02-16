"use client";
import type { NextPage } from "next";
import { useMemo, type CSSProperties } from "react";

export type ControlHandleType = {
  className?: string;
  text?: string;

  /** Variant props */
  state?: CSSProperties["state"];
  type?: CSSProperties["type"];

  /** Style props */
  tooltipMarginLeft?: CSSProperties["marginLeft"];
};

const ControlHandle: NextPage<ControlHandleType> = ({
  className = "",
  state = "Default",
  type = false,
  tooltipMarginLeft,
  text,
}) => {
  const tooltipStyle: CSSProperties = useMemo(() => {
    return {
      marginLeft: tooltipMarginLeft,
    };
  }, [tooltipMarginLeft]);

  return (
    <div
      className={`mt-[-8px] h-6 w-6 rounded-spacing-lg border-gray-950 border-solid border-[1.5px] box-border flex items-end pt-num-01 px-num-01 pb-8 relative isolate shrink-0 text-center text-num-12 text-gray-950 font-overused-grotesk ${className}`}
    >
      <div className="h-full w-full absolute !!m-[0 important] top-[0px] right-[0px] bottom-[0px] left-[0px] shadow-[0px_4px_8px_-2px_rgba(16,_24,_40,_0.1),_0px_2px_4px_-2px_rgba(16,_24,_40,_0.06)] rounded-radius-full bg-gray-0 border-gray-950 border-solid border-[2px] box-border overflow-hidden z-[0] shrink-0" />
      <div
        className="ml-[-16px] shadow-[0px_12px_16px_-4px_rgba(16,_24,_40,_0.08),_0px_4px_6px_-2px_rgba(16,_24,_40,_0.03)] flex flex-col items-center shrink-0 z-[1]"
        style={tooltipStyle}
      >
        <div className="w-full rounded-radius-md bg-gray-0 border-gray-50 border-solid border-[1px] box-border flex flex-col items-start py-spacing-md px-spacing-lg max-w-full">
          <div className="relative leading-[18px] font-semibold">{text}</div>
        </div>
      </div>
    </div>
  );
};

export default ControlHandle;
