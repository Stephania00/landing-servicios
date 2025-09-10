import { Check } from "heroicons-react";
import React from "react";

export function CheckMark({ text }: { text: string }) {
  return (
    <div className="flex items-start py-1">
      <div className="w-4 h-4 mr-2 text-[#3975FF] flex-shrink-0 mt-0.5">
        <Check
          onPointerEnterCapture={undefined}
          onPointerLeaveCapture={undefined}
        />
      </div>
      <span className="text-gray-700 text-xs">{text}</span>
    </div>
  );
}




