import React, { useState } from "react";
import ProgressCart from "../Charts/ProgressCart";
import TaskCard from "../Tasks/TaskCard";
import { useEmployees } from "../../fakeUserData/fakeApi";
import TaskSummary from "../Tasks/TaskSummary";
import { Link } from "react-router-dom";
import AiButtonIcon from "../../assets/dashboard/AiButtonIcon.png";
import TaskModal from "../Tasks/TaskModal";

const Progress = () => {
  const { employeesData } = useEmployees();
    const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="flex  gap-3 h-full">
      <div className=" w-[570px] h-full ml-[30px]">
        <ProgressCart />

        {employeesData.map((user) => (
          <div key={user.id} className="grid grid-cols-2 mt-6  gap-4">
            <TaskCard
              value={user.taskCounts.assigned}
              label="Assigned Task"
              color="bg-[#22E194]"
              textColor="text-black"
            />
            <TaskCard
              value={user.taskCounts.inProgress}
              label="In Progress"
              color="bg-[#FF9110]"
              textColor="text-white"
            />
            <TaskCard
              value={user.taskCounts.completed}
              label="Completed"
              color="bg-[#3F29FF]"
              textColor="text-white"
            />
          </div>
        ))}
      </div>
      <div className=" w-full  p-2 ">
        <div className="flex h-[39] p-2  items-center justify-between">
          <div className="font-poppins font-semibold text-3xl leading-[130%] tracking-[-0.02em]">
            Tasks
          </div>
          <Link className="font-poppins font-normal text-xl text-[#22E194] leading-[130%] tracking-[-0.02em] align-bottom"
            onClick={() => setIsModalOpen(true)}
          >
           
            view All
          </Link>
        </div>
        <div className="flex gap-2  justify-between mt-6">
          <button className="w-30   h-8 cursor-pointer border border-[#C6C6C6] rounded-lg">
            Assigned
          </button>
          <button className="w-30 bg-[#22E194]  h-8 cursor-pointer border border-[#C6C6C6] rounded-lg">
            in Progress
          </button>
          <button className="w-30   h-8 cursor-pointer border border-[#C6C6C6] rounded-lg">
            Completed
          </button>
        </div>
        {employeesData[0].tasks.map((task) => (
          <div className="mt-5">
            <TaskSummary
              key={task.id}
              title={task.title}
              description={task.description}
              time={task.time}
              progress={task.progress}
              icon={task.icon}
            />
          </div>
        ))}

        {isModalOpen && <TaskModal onClose={() => setIsModalOpen(false)} />}
        <img className="mt-18 flex ml-65" src={AiButtonIcon} alt="" />
      </div>
    </div>
  );
};

export default Progress;