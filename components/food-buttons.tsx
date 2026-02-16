import type { NextPage } from "next";
import Image from "next/image";

export type FoodButtonsType = {
  className?: string;
};

const FoodButtons: NextPage<FoodButtonsType> = ({ className = "" }) => {
  return (
    <div
      className={`self-stretch flex items-start flex-wrap content-start p-num-8 gap-2 ${className}`}
    >
      <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
        <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
          air-dried
        </div>
      </button>
      <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
        <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
          baked
        </div>
      </button>
      <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
        <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
          birdseed
        </div>
      </button>
      <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
        <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
          dehydrated
        </div>
      </button>
      <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
        <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
          dry food
        </div>
      </button>
      <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
        <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
          freeze-dried
        </div>
      </button>
      <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
        <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
          frozen
        </div>
      </button>
      <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
        <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
          grass
        </div>
      </button>
      <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-10 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
        <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
          liquid
        </div>
      </button>
      <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
        <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
          mealworms
        </div>
      </button>
      <button className="cursor-pointer border-gray-100 border-solid border-[1px] py-num-6 px-num-11 bg-[transparent] rounded-num-999 overflow-hidden flex items-center justify-center hover:bg-lightgray-100 hover:border-gray-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
        <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-gray-800 text-left">
          sticks
        </div>
      </button>
      <button className="cursor-pointer [border:none] py-num-4 px-num-12 bg-[transparent] rounded-num-999 overflow-hidden flex items-center">
        <button className="cursor-pointer [border:none] p-num-01 bg-[transparent] flex items-center gap-2">
          <Image
            className="w-4 relative max-h-full"
            loading="lazy"
            width={16}
            height={16}
            sizes="100vw"
            alt=""
            src="/plus1.svg"
          />
          <div className="relative text-num-14 leading-[120%] capitalize font-medium font-overused-grotesk text-colors-pink text-left">
            show more
          </div>
        </button>
      </button>
    </div>
  );
};

export default FoodButtons;
