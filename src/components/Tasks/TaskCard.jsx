import React from "react";

const TaskCard = ({ value, label, color, textColor }) => {
  return (
    <div
      className={`${color} top-[600px] flex flex-col p-3 gap-3  w-[275px] h-[105px] rounded-[10px]`}
    >
      <span
        className={` ${textColor} font-poppins font-semibold text-3xl leading-[30px] tracking-[-0.01em]`}
      >
        {value}
      </span>
      <span
        className={` ${textColor} font-poppins font-small text-[20px] leading-[30px] tracking-[-0.01em]`}
      >
        {label}
      </span>
    </div>
  );
};

export default TaskCard;
