import React from "react";
import dayjs from "dayjs";

const CalendarHeader = () => {
  const today = dayjs();
  const days = Array.from({ length: 8 }, (_, i) => today.add(i, "day"));

  return (
    <div className="absolute top-[130px]  left-[290px] w-[956px] h-[109px] flex gap-[20px]">
      {days.map((day) => {
        const isToday = day.isSame(today, "day");

        return (
          <div
            key={day.format("YYYY-MM-DD")}
            className={`w-[80px] h-[90px] rounded-[15px] border-[2.27px] p-[10px] flex flex-col items-center justify-center text-center
              ${isToday ? "bg-[#22E194] text-[#192026] border-none" : "bg-[#FFFFFF] text-[#192026] border-[#C6C6C6]"}`}
          >
            {/* Day Number */}
            <div
              className={`font-poppins font-[600] text-[25px] leading-[30px] tracking-[0px] ${
                isToday ? "text-[#192026]" : "text-[#192026]"
              }`}
            >
              {day.format("D")}
            </div>

            {/* Week Day */}
            <div
              className={`font-poppins font-[400] text-[20.66px] leading-[36.26px] tracking-[2.27px] uppercase ${
                isToday ? "text-[#192026]" : "text-[#C6C6C6]"
              }`}
            >
              {day.format("ddd")}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CalendarHeader;
