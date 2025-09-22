import React, { useState } from "react";
import { useEmployees } from "../../fakeUserData/fakeApi";
import { IoClose } from "react-icons/io5";
import { CircularProgressbar } from "react-circular-progressbar";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const TaskModal = ({ onClose }) => {
  const { employeesData } = useEmployees();
  const [activeTab, setActiveTab] = useState("summary");

  const tasks = employeesData[0]?.tasks || [];

  // Example categories data (isko API se bhi laa sakte tha ma)
  const categoriesData = [
    { name: "Social Emotional", value: 35, color: "#22E194" },
    { name: "Social Studies", value: 25, color: "#FF6B6B" },
    { name: "Science", value: 35, color: "#3F29FF" },
    { name: "Physical", value: 35, color: "#38BDF8" },
    { name: "Language", value: 25, color: "#FACC15" },
    { name: "Creative Art", value: 25, color: "#A855F7" },
    { name: "Math & Reasoning", value: 35, color: "#14B8A6" },
  ];

  return (
    <div className="fixed inset-0 bg-[#1F1F1FDE] flex justify-center items-center z-50">
      <div className="bg-white w-[500px] h-[515px] rounded-3xl p-6 relative overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 text-2xl cursor-pointer"
        >
          <IoClose />
        </button>
        <h2 className="text-xl text-black font-semibold mb-4">Tasks</h2>
        <div className="mt-4 flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab("summary")}
            className={`flex-1 py-2 rounded-lg font-semibold ${
              activeTab === "summary"
                ? "bg-[#22E194] text-black"
                : "bg-gray-300 text-black"
            }`}
          >
            Task Summary
          </button>
          <button
            onClick={() => setActiveTab("categories")}
            className={`flex-1 py-2 rounded-lg font-semibold ${
              activeTab === "categories"
                ? "bg-[#22E194] text-black"
                : "bg-gray-300 text-black"
            }`}
          >
            Categories
          </button>
        </div>
        <div className="flex  absolute top-30 gap-2 mb-4">
          <button className="px-4 py-1 bg-[#22E194] text-black rounded-lg text-sm">
            Assigned Tasks
          </button>
          <button className="px-4 py-1 bg-gray-200 text-gray-500 rounded-lg text-sm">
            In Progress
          </button>
          <button className="px-4 py-1 bg-gray-200 text-gray-500 rounded-lg text-sm">
            Completed
          </button>
        </div>

        {/* Content switch */}
        {activeTab === "summary" && (
          <div className="flex flex-col mt-13 gap-3 max-h-[350px] overflow-y-auto scrollbar-hidden">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex justify-between items-center gap-2 shadow-md rounded-xl p-2 mb-4"
              >
                <div className="bg-[#22E1944D] h-16 w-16 flex justify-center items-center rounded-xl">
                  <img src={task.icon} alt="taskSummaryIcon" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-black text-lg">
                    {task.title}
                  </h3>
                  <p className="text-sm text-gray-500">{task.description}</p>
                  <p className="text-xs text-[#22E194] mt-1">{task.time}</p>
                </div>

                {/* Circular Progress Bar */}
                <div className="w-[60px]  h-[60px] flex flex-col items-center justify-center">
                  <CircularProgressbar
                    value={task.progress}
                    text={`${task.progress}%\nDone`}
                    styles={{
                      path: {
                        stroke: task.progress === 100 ? "#4CAF50" : "#FFA500",
                        strokeLinecap: "round",
                        transition: "stroke-dashoffset 0.5s ease 0s",
                      },
                      trail: { stroke: "#e0e0e0" },
                      text: {
                        fill: "#4CAF50",
                        fontSize: "13px",
                        fontWeight: "bold",
                        lineHeight: "1.2",
                      },
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex mt-13  flex-col items-center">
          <h3 className="text-lg font-semibold mb-2 mr-60">
            Categories Progress Chart
          </h3>

          <div className="relative">
            <PieChart width={400} height={314}>
              <Pie
                data={categoriesData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={78}
                paddingAngle={3}
                dataKey="value"
                labelLine={true}
                label={({ percent, x, y }) => (
                  <text
                    x={x}
                    y={y}
                    fill="#333"
                    textAnchor={x > 200 ? "start" : "end"}
                    dominantBaseline="central"
                    fontSize={15}
                    fontWeight="bold"
                  >
                    {`${Math.round(percent * 100)}%`}
                  </text>
                )}
              >
                {categoriesData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>

              <Tooltip />
              <Legend
                layout="horizontal"
                verticalAlign="bottom"
                align="start"
                iconType="square"
                wrapperStyle={{ marginTop: "40px" }}
              />
            </PieChart>
            <div className="absolute top-[120px] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="text-2xl font-bold text-gray-600">Progress</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
