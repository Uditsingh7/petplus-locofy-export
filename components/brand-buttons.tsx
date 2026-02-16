import type { NextPage } from "next";
import Image from "next/image";
import Checkbox from "./checkbox";

export type BrandButtonsType = {
  className?: string;
};

const BrandButtons: NextPage<BrandButtonsType> = ({ className = "" }) => {
  return (
    <div
      className={`self-stretch flex flex-col items-start p-num-8 gap-2 text-left text-num-14 text-gray-800 font-overused-grotesk ${className}`}
    >
      <div className="self-stretch rounded-num-999 overflow-hidden flex items-center justify-between py-num-4 px-num-12 gap-5">
        <div className="w-num-131 flex items-center gap-1.5">
          <Checkbox
            checked={false}
            indeterminate={false}
            size="sm"
            state="Default"
            text={false}
            type="Checkbox"
          />
          <div className="relative leading-[120%] capitalize font-medium">
            8in1
          </div>
        </div>
        <div className="relative leading-[120%] capitalize font-medium text-gray-950">
          (4)
        </div>
      </div>
      <div className="self-stretch rounded-num-999 overflow-hidden flex items-center justify-between py-num-4 px-num-12 gap-5">
        <div className="w-num-131 flex items-center gap-2">
          <Checkbox
            checked={false}
            indeterminate={false}
            size="sm"
            state="Default"
            text={false}
            type="Checkbox"
          />
          <div className="relative leading-[120%] capitalize font-medium">
            absolute holistic
          </div>
        </div>
        <div className="relative leading-[120%] capitalize font-medium text-gray-950">
          (4)
        </div>
      </div>
      <div className="self-stretch rounded-num-999 overflow-hidden flex items-center justify-between py-num-4 px-num-12 gap-5">
        <div className="w-num-131 flex items-center gap-2">
          <Checkbox
            checked={false}
            indeterminate={false}
            size="sm"
            state="Default"
            text={false}
            type="Checkbox"
          />
          <div className="relative leading-[120%] capitalize font-medium">
            addiction
          </div>
        </div>
        <div className="relative leading-[120%] capitalize font-medium text-gray-950">
          (4)
        </div>
      </div>
      <div className="self-stretch rounded-num-999 overflow-hidden flex items-center justify-between py-num-4 px-num-12 gap-5">
        <div className="w-num-131 flex items-center gap-2">
          <Checkbox
            checked={false}
            indeterminate={false}
            size="sm"
            state="Default"
            text={false}
            type="Checkbox"
          />
          <div className="relative leading-[120%] capitalize font-medium">
            alpha sprit
          </div>
        </div>
        <div className="relative leading-[120%] capitalize font-medium text-gray-950">
          (4)
        </div>
      </div>
      <div className="self-stretch rounded-num-999 overflow-hidden flex items-center justify-between py-num-4 px-num-12 gap-5">
        <div className="w-num-131 flex items-center gap-2">
          <Checkbox
            checked={false}
            indeterminate={false}
            size="sm"
            state="Default"
            text={false}
            type="Checkbox"
          />
          <div className="relative leading-[120%] capitalize font-medium">
            applaws
          </div>
        </div>
        <div className="relative leading-[120%] capitalize font-medium text-gray-950">
          (4)
        </div>
      </div>
      <div className="self-stretch rounded-num-999 overflow-hidden flex items-center justify-between py-num-4 px-num-12 gap-5">
        <div className="w-num-131 flex items-center gap-2">
          <Checkbox
            checked={false}
            indeterminate={false}
            size="sm"
            state="Default"
            text={false}
            type="Checkbox"
          />
          <div className="relative leading-[120%] capitalize font-medium">
            arden grange
          </div>
        </div>
        <div className="relative leading-[120%] capitalize font-medium text-gray-950">
          (4)
        </div>
      </div>
      <div className="self-stretch rounded-num-999 overflow-hidden flex items-center justify-between py-num-4 px-num-12 gap-5">
        <div className="w-num-131 flex items-center gap-2">
          <Checkbox
            checked={false}
            indeterminate={false}
            size="sm"
            state="Default"
            text={false}
            type="Checkbox"
          />
          <div className="relative leading-[120%] capitalize font-medium">
            armitage
          </div>
        </div>
        <div className="relative leading-[120%] capitalize font-medium text-gray-950">
          (4)
        </div>
      </div>
      <button className="cursor-pointer [border:none] py-num-4 px-num-12 bg-[transparent] self-stretch rounded-num-999 overflow-hidden flex items-center">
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

export default BrandButtons;
