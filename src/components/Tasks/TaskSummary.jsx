import React from "react";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const TaskSummary = ({ title, description, time, progress, icon }) => {
  return (
    <div className="flex justify-between items-center gap-2 shadow-md rounded-xl p-2 mb-4">
      <div className="bg-[#22E1944D] h-16 justify-center items-center rounded-xl flex w-16">
        <img className="" src={icon} alt="taskSummaryIcon" />
      </div>
      <div>
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-sm text-gray-500">{description}</p>
        <p className="text-xs text-[#22E194] mt-1">{time}</p>
      </div>

      {/* Circular Progress Bar */}
      <div className="w-[60px] h-[60px] flex flex-col items-center justify-center">
        <div className="w-full h-full ">
          <CircularProgressbar
            value={progress}
            text={`
              ${progress}%
              Done
            `}
            styles={{
              path: {
                stroke: progress === 100 ? "#4CAF50" : "#FFA500",
                strokeLinecap: "round",
                transition: "stroke-dashoffset 0.5s ease 0s",
              },
              trail: {
                stroke: "#e0e0e0",
              },
              text: {
                fill: "#4CAF50",
                fontSize: "13px",
                fontWeight: "bold",
                textAnchor: "middle",
                dominantBaseline: "middle",
                lineHeight: "1.1",
              },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default TaskSummary;
