import type { NextPage } from "next";
import { type CSSProperties } from "react";

export type BuyBtnType = {
  className?: string;

  /** Variant props */
  property1?: CSSProperties["property1"];
};

const BuyBtn: NextPage<BuyBtnType> = ({
  className = "",
  property1 = "Default",
}) => {
  return (
    <button
      className={`cursor-pointer border-brand-500 border-solid border-[1px] p-num-10 bg-[transparent] h-num-47 w-36 rounded-num-999 box-border overflow-hidden shrink-0 flex items-center justify-center ${className}`}
    >
      <div className="relative text-num-14 uppercase font-semibold font-overused-grotesk text-brand-500 text-left">
        buy now
      </div>
    </button>
  );
};

export default BuyBtn;
