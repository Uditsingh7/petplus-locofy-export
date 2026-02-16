"use client";
import type { NextPage } from "next";
import { useMemo, type CSSProperties } from "react";
import Image from "next/image";
import BuyBtn from "./buy-btn";

export type FrameComponentType = {
  className?: string;
  sALE?: string;
  image66: string;
  showAED250O?: boolean;
  showDiscountContainer?: boolean;
  showFeatureCm?: boolean;
  showFrameButton?: boolean;
  frameButtonVisible?: boolean;
  property1?: CSSProperties["property1"];

  /** Style props */
  frameDivBackgroundColor?: CSSProperties["backgroundColor"];
  frameDivPadding?: CSSProperties["padding"];
  sALEColor?: CSSProperties["color"];
  priceContainerJustifyContent?: CSSProperties["justifyContent"];
  priceContainerGap?: CSSProperties["gap"];
  priceContainerHeight?: CSSProperties["height"];
  frameDivHeight?: CSSProperties["height"];
  featureCmBorder?: CSSProperties["border"];
  frameButtonBackgroundColor?: CSSProperties["backgroundColor"];
  frameButtonBackgroundColor1?: CSSProperties["backgroundColor"];
};

const FrameComponent: NextPage<FrameComponentType> = ({
  className = "",
  frameDivBackgroundColor,
  frameDivPadding,
  sALE,
  sALEColor,
  image66,
  priceContainerJustifyContent,
  priceContainerGap,
  priceContainerHeight,
  showAED250O,
  showDiscountContainer,
  frameDivHeight,
  showFeatureCm,
  featureCmBorder,
  showFrameButton,
  frameButtonBackgroundColor,
  frameButtonVisible,
  frameButtonBackgroundColor1,
  property1,
}) => {
  const frameDivStyle: CSSProperties = useMemo(() => {
    return {
      backgroundColor: frameDivBackgroundColor,
      padding: frameDivPadding,
    };
  }, [frameDivBackgroundColor, frameDivPadding]);

  const sALEStyle: CSSProperties = useMemo(() => {
    return {
      color: sALEColor,
    };
  }, [sALEColor]);

  const priceContainerStyle: CSSProperties = useMemo(() => {
    return {
      justifyContent: priceContainerJustifyContent,
      gap: priceContainerGap,
      height: priceContainerHeight,
    };
  }, [priceContainerJustifyContent, priceContainerGap, priceContainerHeight]);

  const frameDiv1Style: CSSProperties = useMemo(() => {
    return {
      height: frameDivHeight,
    };
  }, [frameDivHeight]);

  const featureCmStyle: CSSProperties = useMemo(() => {
    return {
      border: featureCmBorder,
    };
  }, [featureCmBorder]);

  const frameButtonStyle: CSSProperties = useMemo(() => {
    return {
      backgroundColor: frameButtonBackgroundColor,
    };
  }, [frameButtonBackgroundColor]);

  const frameButton1Style: CSSProperties = useMemo(() => {
    return {
      backgroundColor: frameButtonBackgroundColor1,
    };
  }, [frameButtonBackgroundColor1]);

  return (
    <section
      className={`rounded-num-24 bg-gray-0 border-gray-200 border-solid border-[1px] overflow-hidden shrink-0 flex flex-col items-center py-num-10 px-num-16 gap-1 text-left text-num-12 text-gray-0 font-overused-grotesk ${className}`}
    >
      <div className="self-stretch flex flex-col items-start">
        <div
          className="rounded-num-999 bg-colors-pink flex items-center justify-center py-num-8 px-num-6"
          style={frameDivStyle}
        >
          <div
            className="relative leading-[120%] font-semibold"
            style={sALEStyle}
          >
            {sALE}
          </div>
        </div>
      </div>
      <Image
        className="w-num-200 relative max-h-full object-cover"
        loading="lazy"
        width={200}
        height={200}
        sizes="100vw"
        alt=""
        src={image66}
      />
      <div
        className="w-num-200 overflow-hidden flex items-center justify-between gap-5 text-num-20 text-gray-800"
        style={priceContainerStyle}
      >
        <div className="flex flex-col items-start justify-center py-num-8 px-num-01 gap-1">
          <h3 className="m-0 relative text-[length:inherit] leading-[120%] font-extrabold font-[inherit] mq450:text-num-16 mq450:leading-num-19">
            AED 225.O
          </h3>
          {!!showAED250O && (
            <div className="relative text-num-10 [text-decoration:line-through] leading-[120%] font-plus-jakarta-sans text-colors-pink">
              AED 250.O
            </div>
          )}
        </div>
        {!!showDiscountContainer && (
          <div className="rounded-num-999 bg-colors-pink flex items-center justify-center py-num-4 px-num-3 text-num-10 text-gray-0">
            <div className="relative leading-[120%] font-semibold">20% OFF</div>
          </div>
        )}
      </div>
      <div className="w-num-200 h-num-75 overflow-hidden shrink-0 flex items-start py-num-10 px-num-4 box-border text-num-14 text-gray-900">
        <div className="flex-1 relative leading-[120%] font-semibold">
          Danish Design Jute organic Snuggle Dog Bed
        </div>
      </div>
      <div
        className="self-stretch flex items-start py-num-12 px-num-01 gap-1"
        style={frameDiv1Style}
      >
        {!!showFeatureCm && (
          <button
            className="cursor-pointer [border:none] p-num-8 bg-gray-950 rounded-num-999 flex items-center justify-center hover:bg-gray-800"
            style={featureCmStyle}
          >
            <div className="relative text-num-12 leading-[120%] font-medium font-overused-grotesk text-gray-0 text-left">
              76cm
            </div>
          </button>
        )}
        {!!showFrameButton && (
          <button
            className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-7 bg-[transparent] rounded-num-999 flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border"
            style={frameButtonStyle}
          >
            <div className="relative text-num-12 leading-[120%] font-medium font-overused-grotesk text-gray-800 text-left">
              89cm
            </div>
          </button>
        )}
        {!!frameButtonVisible && (
          <button
            className="cursor-pointer border-gray-100 border-solid border-[1px] p-num-6 bg-[transparent] rounded-num-999 flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border"
            style={frameButton1Style}
          >
            <div className="relative text-num-12 leading-[120%] font-medium font-overused-grotesk text-gray-800 text-left">
              101cm
            </div>
          </button>
        )}
      </div>
      <div className="self-stretch flex flex-col items-start gap-2 text-colors-blue">
        <div className="self-stretch flex items-start gap-1">
          <button className="cursor-pointer border-brand-100 border-solid border-[1px] py-num-10 px-num-9 bg-brand-50 h-num-47 rounded-num-999 box-border overflow-hidden flex items-center gap-2 hover:bg-lavender hover:border-thistle-100 hover:border-solid hover:hover:border-[1px] hover:box-border">
            <Image
              className="w-4 relative max-h-full"
              loading="lazy"
              width={16}
              height={16}
              sizes="100vw"
              alt=""
              src="/shopping-cart-021.svg"
            />
            <div className="relative text-num-14 uppercase font-semibold font-overused-grotesk text-brand-500 text-left">
              +
            </div>
          </button>
          <BuyBtn property1={property1} />
        </div>
        <div className="self-stretch flex items-center justify-center py-num-4 px-num-8">
          <div className="relative leading-[120%] font-medium">
            Delivery in 1-2 Days
          </div>
        </div>
      </div>
    </section>
  );
};

export default FrameComponent;
