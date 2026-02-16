"use client";
import type { NextPage } from "next";
import { useState } from "react";
import Image from "next/image";
import ControlHandle from "../components/control-handle";
import BrandButtons from "../components/brand-buttons";
import FoodButtons from "../components/food-buttons";
import FrameComponent from "../components/frame-component";
import FrameComponent1 from "../components/frame-component1";

const Root: NextPage = () => {
  const [frameComponentItems] = useState([
    {
      frameDivBackgroundColor: "#ff2d55" as const,
      frameDivPadding: "8px 6px" as const,
      sALE: "SALE",
      sALEColor: "#fff" as const,
      image66: "/image-66@2x.png",
      priceContainerJustifyContent: "space-between" as const,
      priceContainerGap: "20px" as const,
      priceContainerHeight: undefined,
      showAED250O: true,
      showDiscountContainer: true,
      frameDivHeight: undefined,
      showFeatureCm: true,
      featureCmBorder: "none" as const,
      showFrameButton: true,
      frameButtonBackgroundColor: "transparent" as const,
      frameButtonVisible: true,
      frameButtonBackgroundColor1: "transparent" as const,
      property1: "Default" as const,
    },
    {
      frameDivBackgroundColor: "#30b0c7" as const,
      frameDivPadding: "8px" as const,
      sALE: "DEAL",
      sALEColor: undefined,
      image66: "/image-67@2x.png",
      priceContainerJustifyContent: "unset" as const,
      priceContainerGap: "10px" as const,
      priceContainerHeight: "41px" as const,
      showAED250O: false,
      showDiscountContainer: false,
      frameDivHeight: "48px" as const,
      showFeatureCm: false,
      featureCmBorder: "unset" as const,
      showFrameButton: false,
      frameButtonBackgroundColor: "unset" as const,
      frameButtonVisible: false,
      frameButtonBackgroundColor1: "unset" as const,
      property1: "Default" as const,
    },
    {
      frameDivBackgroundColor: "#f2f2f2" as const,
      frameDivPadding: "8px" as const,
      sALE: "LAST 2",
      sALEColor: "#ff2d55" as const,
      image66: "/image-76@2x.png",
      priceContainerJustifyContent: undefined,
      priceContainerGap: undefined,
      priceContainerHeight: undefined,
      showAED250O: true,
      showDiscountContainer: true,
      frameDivHeight: "48px" as const,
      showFeatureCm: false,
      featureCmBorder: "unset" as const,
      showFrameButton: false,
      frameButtonBackgroundColor: "unset" as const,
      frameButtonVisible: false,
      frameButtonBackgroundColor1: "unset" as const,
      property1: "Default" as const,
    },
  ]);
  const [frameComponent1Items] = useState([
    {
      image77: "/image-77@2x.png",
      property1: "Default" as const,
    },
    {
      image77: "/image-77@2x.png",
      property1: "Default" as const,
    },
    {
      image77: "/image-77@2x.png",
      property1: "Default" as const,
    },
    {
      image77: "/image-77@2x.png",
      property1: "Default" as const,
    },
    {
      image77: "/image-77@2x.png",
      property1: "Default" as const,
    },
    {
      image77: "/image-77@2x.png",
      property1: "Default" as const,
    },
    {
      image77: "/image-77@2x.png",
      property1: "Default" as const,
    },
    {
      image77: "/image-77@2x.png",
      property1: "Default" as const,
    },
    {
      image77: "/image-77@2x.png",
      property1: "Default" as const,
    },
    {
      image77: "/image-77@2x.png",
      property1: "Default" as const,
    },
    {
      image77: "/image-77@2x.png",
      property1: "Default" as const,
    },
    {
      image77: "/image-77@2x.png",
      property1: "Default" as const,
    },
    {
      image77: "/image-77@2x.png",
      property1: "Default" as const,
    },
  ]);
  return (
    <div className="w-full relative flex items-center flex-wrap content-center gap-12 leading-[normal] tracking-[normal] text-left text-num-16 text-gray-900 font-overused-grotesk mq750:gap-6">
      <div className="self-stretch w-[325px] bg-gray-0 overflow-hidden shrink-0 flex flex-col items-start p-6 box-border gap-2.5 max-w-full mq1050:pt-5 mq1050:pb-5 mq1050:box-border">
        <div className="flex items-center justify-center gap-2.5 text-[24px]">
          <Image
            className="cursor-pointer [border:none] p-num-01 bg-[transparent] h-6 w-6 relative"
            width={24}
            height={24}
            sizes="100vw"
            alt=""
            src="/settings-04.svg"
          >
            <div className="relative hidden" />
          </Image>
          <h3 className="m-0 relative text-[length:inherit] leading-[120%] capitalize font-semibold font-[inherit] mq450:text-[19px] mq450:leading-[23px]">
            filters
          </h3>
        </div>
        <div className="self-stretch border-gray-200 border-solid border-b-[1px] flex flex-col items-start pt-num-16 px-num-01 pb-3.5 gap-14 mq450:gap-7">
          <div className="relative leading-[120%] capitalize font-semibold">
            Price
          </div>
          <div className="self-stretch h-6 flex items-start py-num-8 px-num-01 box-border">
            <div className="h-2 w-[277px] relative rounded-radius-full bg-gray-50 hidden" />
            <div className="h-2 w-[69.3px] rounded-[9999px] bg-gray-950 flex items-start gap-[33px] z-[1]">
              <div className="h-2 w-[69px] relative rounded-radius-full bg-gray-950 hidden shrink-0" />
              <ControlHandle state="Default" type="Tooltip" text="9 AED" />
              <ControlHandle
                state="Default"
                type="Tooltip"
                tooltipMarginLeft="-21.5px"
                text="199 AED"
              />
            </div>
          </div>
        </div>
        <div className="self-stretch border-gray-200 border-solid border-b-[1px] flex flex-col items-start pt-num-16 px-num-01 pb-3.5 gap-6">
          <div className="relative leading-[120%] capitalize font-semibold">
            pet type
          </div>
          <div className="self-stretch flex items-start flex-wrap content-start p-num-8 gap-2">
            <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-10 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
              <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
                bird
              </div>
            </button>
            <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
              <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
                cats
              </div>
            </button>
            <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
              <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
                dogs
              </div>
            </button>
            <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
              <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
                dog | cat
              </div>
            </button>
            <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
              <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
                small pets
              </div>
            </button>
            <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
              <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
                small pets | bird
              </div>
            </button>
            <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-10 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
              <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
                bird | reptile
              </div>
            </button>
            <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
              <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
                rabbit
              </div>
            </button>
          </div>
        </div>
        <div className="self-stretch border-gray-200 border-solid border-b-[1px] flex flex-col items-start pt-num-16 px-num-01 pb-3.5 gap-6">
          <div className="relative leading-[120%] capitalize font-semibold">
            brand
          </div>
          <BrandButtons />
        </div>
        <div className="self-stretch border-gray-200 border-solid border-b-[1px] flex flex-col items-start pt-num-16 px-num-01 pb-3.5 gap-6">
          <div className="relative leading-[120%] capitalize font-semibold">
            food form
          </div>
          <FoodButtons />
        </div>
      </div>
      <main className="flex-1 flex flex-col items-start justify-center py-12 px-14 box-border min-w-[740px] lg:py-[31px] lg:px-7 lg:box-border mq1050:pt-5 mq1050:pb-5 mq1050:box-border mq1050:min-w-full">
        <section className="self-stretch overflow-x-auto flex items-start justify-center flex-wrap content-start py-num-16 px-num-01 gap-6">
          {frameComponentItems.map((item, index) => (
            <FrameComponent
              key={index}
              frameDivBackgroundColor={item.frameDivBackgroundColor}
              frameDivPadding={item.frameDivPadding}
              sALE={item.sALE}
              sALEColor={item.sALEColor}
              image66={item.image66}
              priceContainerJustifyContent={item.priceContainerJustifyContent}
              priceContainerGap={item.priceContainerGap}
              priceContainerHeight={item.priceContainerHeight}
              showAED250O={item.showAED250O}
              showDiscountContainer={item.showDiscountContainer}
              frameDivHeight={item.frameDivHeight}
              showFeatureCm={item.showFeatureCm}
              featureCmBorder={item.featureCmBorder}
              showFrameButton={item.showFrameButton}
              frameButtonBackgroundColor={item.frameButtonBackgroundColor}
              frameButtonVisible={item.frameButtonVisible}
              frameButtonBackgroundColor1={item.frameButtonBackgroundColor1}
              property1={item.property1}
            />
          ))}
          {frameComponent1Items.map((item, index) => (
            <FrameComponent1
              key={index}
              image77={item.image77}
              property1={item.property1}
            />
          ))}
        </section>
      </main>
    </div>
  );
};

export default Root;
