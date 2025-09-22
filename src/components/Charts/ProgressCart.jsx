import React from "react";
import ProgressDonutChart from "./ProgressDonutChart";
import { useEmployees } from "../../fakeUserData/fakeApi";
const ProgressCart = () => {
  const { employeesData } = useEmployees();
  return (
    <div className=" w-[568px]  mt-7 h-[330px] rounded-[33.18px] bg-[#1E1D1DE3] flex  px-9">
      {/* Left Side Text */}
      <div className=" ab flex flex-col mt-6 flex-1 text-white space-y-2">
        <h2 className=" text-[36px] font-bold leading-tight">
          Last 30 <br /> Days' Progress
        </h2>
        <span className="text-green-400 text-xl font-medium">
          {employeesData.map((user) => (
            <h1 key={user.id}>{user.name}</h1>
          ))}
        </span>
      </div>
      {/* Right Side Donut */}
      <div className="w-[200px] h-[200px] flex items-center justify-center mt-13 mr-3 ">
        <ProgressDonutChart />
      </div>
    </div>
  );
};

export default ProgressCart;
